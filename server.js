const express = require('express');
const ftp = require('basic-ftp');
const SftpClient = require('ssh2-sftp-client');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');
const archiver = require('archiver');

const app = express();
const PORT = 3000;

// ============ RAM EFFICIENCY CONFIG ============
const MAX_SESSIONS = 10;                    // Max concurrent FTP sessions
const SESSION_TIMEOUT = 15 * 60 * 1000;    // 15 min idle timeout
const IDLE_CHECK_INTERVAL = 60 * 1000;     // Check idle sessions every 60s
const CLEANUP_INTERVAL = 5 * 60 * 1000;    // Clean temp files every 5 min

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Multer config - limit file size to 500MB
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 500 * 1024 * 1024 } });

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Store active FTP sessions
const sessions = new Map();

// ============ SESSION MANAGEMENT ============

function touchSession(session) {
    session.lastActivity = Date.now();
}

function getSession(sessionId) {
    const session = sessions.get(sessionId);
    if (!session) {
        throw new Error('Session not found');
    }
    touchSession(session);
    return session;
}

class FtpWrapper {
    constructor(client) { this.client = client; this.isSftp = false; this.closed = false; }
    isClosed() { return this.closed || this.client.closed; }
    async list(dir) { 
        const files = await this.client.list(dir);
        return files.map(f => ({
            name: f.name, 
            isDirectory: f.isDirectory, 
            size: f.size, 
            modifiedAt: f.modifiedAt || f.rawModifiedAt,
            permissions: typeof f.permissions === 'object' ? 
                (f.permissions.user + f.permissions.group + f.permissions.world) : 
                (f.permissions || '-')
        }));
    }
    async downloadTo(local, remote) { await this.client.downloadTo(local, remote); }
    async uploadFrom(local, remote) { await this.client.uploadFrom(local, remote); }
    async ensureDir(dir) { await this.client.ensureDir(dir); }
    async removeDir(dir) { await this.client.removeDir(dir); }
    async remove(file) { await this.client.remove(file); }
    async rename(oldPath, newPath) { await this.client.rename(oldPath, newPath); }
    async close() { this.closed = true; try { this.client.close(); } catch(e){} }
}

class SftpWrapper {
    constructor(client) { this.client = client; this.isSftp = true; this.closed = false; }
    isClosed() { return this.closed; }
    async list(dir) {
        let target = dir;
        // SFTP absolute root fallback
        if (dir === '/') {
            try { target = await this.client.cwd(); } catch(e) {}
        }
        const files = await this.client.list(target);
        return files.map(f => ({
            name: f.name, 
            isDirectory: f.type === 'd', 
            size: f.size, 
            modifiedAt: f.modifyTime ? new Date(f.modifyTime).toISOString() : new Date().toISOString(),
            permissions: f.rights ? 
                (f.rights.user + f.rights.group + f.rights.other) : 
                (f.permissions || '-')
        }));
    }
    async downloadTo(local, remote) { await this.client.fastGet(remote, local); }
    async uploadFrom(local, remote) { await this.client.fastPut(local, remote); }
    async ensureDir(dir) { 
        const exists = await this.client.exists(dir);
        if (!exists) await this.client.mkdir(dir, true);
    }
    async removeDir(dir) { await this.client.rmdir(dir, true); }
    async remove(file) { await this.client.delete(file); }
    async rename(oldPath, newPath) { await this.client.rename(oldPath, newPath); }
    async close() { this.closed = true; try { await this.client.end(); } catch(e){} }
}

async function createClient(config) {
    if (config.protocol === 'sftp') {
        const client = new SftpClient();
        client.on('error', (err) => console.error('SFTP Error:', err.message));
        client.on('end', () => console.log('SFTP connection ended'));
        await client.connect({
            host: config.host,
            port: config.port || 22,
            username: config.user || 'root',
            password: config.password || '',
            readyTimeout: 20000,
            retries: 2
        });
        return new SftpWrapper(client);
    } else {
        const client = new ftp.Client();
        client.ftp.verbose = false;
        await client.access({
            host: config.host,
            port: config.port || 21,
            user: config.user || 'anonymous',
            password: config.password || '',
            secure: config.secure || false
        });
        return new FtpWrapper(client);
    }
}

async function getClient(session) {
    if (!session.client || session.client.isClosed()) {
        if (session.client) {
            try { await session.client.close(); } catch (e) { /* ignore */ }
        }
        session.client = await createClient(session.config);
    }
    return session.client;
}

function destroySession(sessionId) {
    const session = sessions.get(sessionId);
    if (session) {
        try { if (session.client) session.client.close(); } catch (e) { /* ignore */ }
        session.client = null;
        sessions.delete(sessionId);
    }
}

// ============ IDLE SESSION CLEANUP ============
setInterval(() => {
    const now = Date.now();
    for (const [id, session] of sessions) {
        if (now - session.lastActivity > SESSION_TIMEOUT) {
            console.log(`[Cleanup] Closing idle session: ${session.name} (${id})`);
            destroySession(id);
        }
    }
}, IDLE_CHECK_INTERVAL);

// ============ TEMP FILE CLEANUP ============
setInterval(() => {
    try {
        const files = fs.readdirSync(uploadsDir);
        const now = Date.now();
        for (const file of files) {
            const filePath = path.join(uploadsDir, file);
            try {
                const stat = fs.statSync(filePath);
                if (now - stat.mtimeMs > 10 * 60 * 1000) {
                    fs.unlinkSync(filePath);
                }
            } catch (e) { /* ignore */ }
        }
    } catch (e) { /* ignore */ }
}, CLEANUP_INTERVAL);

// ============ API ROUTES ============

app.post('/api/connect', async (req, res) => {
    try {
        if (sessions.size >= MAX_SESSIONS) {
            return res.status(429).json({ error: `Maximum ${MAX_SESSIONS} concurrent sessions reached. Disconnect a session first.` });
        }

        const { host, port, user, password, secure, name, protocol } = req.body;
        if (!host) {
            return res.status(400).json({ error: 'Host is required' });
        }

        const config = {
            protocol: protocol || 'ftp',
            host,
            port: port || (protocol === 'sftp' ? 22 : 21),
            user: user || (protocol === 'sftp' ? 'root' : 'anonymous'),
            password: password || '',
            secure: secure || false
        };

        const client = await createClient(config);
        const sessionId = uuidv4();

        sessions.set(sessionId, {
            id: sessionId,
            name: name || `${config.user}@${host}`,
            config,
            client,
            connectedAt: new Date().toISOString(),
            lastActivity: Date.now()
        });

        res.json({
            sessionId,
            name: name || `${config.user}@${host}`,
            message: 'Connected successfully'
        });
    } catch (err) {
        res.status(500).json({ error: `Connection failed: ${err.message}` });
    }
});

app.post('/api/disconnect', async (req, res) => {
    try {
        const { sessionId } = req.body;
        if (!sessions.has(sessionId)) {
            return res.status(404).json({ error: 'Session not found' });
        }
        destroySession(sessionId);
        res.json({ message: 'Disconnected successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/sessions', (req, res) => {
    const list = [];
    for (const [id, session] of sessions) {
        list.push({
            id: session.id,
            name: session.name,
            connectedAt: session.connectedAt
        });
    }
    res.json(list);
});

function globToRegex(pattern) {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    return escaped.replace(/\*/g, '.*').replace(/\?/g, '.');
}

function matchesSearch(name, query) {
    const lName = name.toLowerCase();
    const lQuery = query.toLowerCase();
    if (lQuery.includes('*') || lQuery.includes('?')) {
        try {
            return new RegExp('^' + globToRegex(lQuery) + '$', 'i').test(name);
        } catch { return lName.includes(lQuery); }
    }
    return lName.includes(lQuery);
}

app.get('/api/list', async (req, res) => {
    try {
        const { sessionId, dir, page = 1, limit = 100, search = '' } = req.query;
        const session = getSession(sessionId);
        const targetDir = dir || '/';

        let result;
        const getList = async (client) => {
            const files = await client.list(targetDir);
            let mapped = files.map(f => ({
                name: f.name,
                type: f.isDirectory ? 'directory' : 'file',
                size: f.size,
                modifiedAt: f.modifiedAt,
                permissions: f.permissions || '-'
            }));

            if (search) {
                mapped = mapped.filter(f => matchesSearch(f.name, search));
            }

            mapped.sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name);
                return a.type === 'directory' ? -1 : 1;
            });

            return mapped;
        };

        try {
            const client = await getClient(session);
            result = await getList(client);
        } catch (listErr) {
            try {
                if (session.client) { try { await session.client.close(); } catch (e) {} }
                session.client = await createClient(session.config);
                result = await getList(session.client);
            } catch (reconnectErr) {
                throw new Error(`Failed to list directory: ${reconnectErr.message}`);
            }
        }

        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const total = result.length;
        
        if (limitNum > 0) {
            const start = (pageNum - 1) * limitNum;
            result = result.slice(start, start + limitNum);
        }

        res.json({ 
            dir: targetDir, 
            files: result,
            pagination: {
                page: pageNum,
                limit: limitNum,
                total,
                totalPages: limitNum > 0 ? Math.ceil(total / limitNum) : 1
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/download', async (req, res) => {
    try {
        const { sessionId, filePath } = req.query;
        if (!sessionId || !filePath) return res.status(400).json({ error: 'sessionId and filePath are required' });

        const session = getSession(sessionId);
        const fileName = path.basename(filePath);
        const localPath = path.join(uploadsDir, `${Date.now()}-${fileName}`);

        try {
            const client = await getClient(session);
            await client.downloadTo(localPath, filePath);
        } catch (dlErr) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await session.client.downloadTo(localPath, filePath);
        }

        res.download(localPath, fileName, (err) => {
            try { fs.unlinkSync(localPath); } catch (e) { /* ignore */ }
            if (err && !res.headersSent) {
                res.status(500).json({ error: 'Download failed' });
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// MULTIPLE DOWNLOAD
const pendingDownloads = new Map();
app.post('/api/prepare-download', async (req, res) => {
    try {
        const { sessionId, items } = req.body;
        if (!sessionId || !items || !items.length) return res.status(400).json({ error: 'Missing params' });
        
        const downloadId = uuidv4();
        pendingDownloads.set(downloadId, { sessionId, items, timestamp: Date.now() });
        res.json({ downloadId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/download-zip', async (req, res) => {
    try {
        const { id } = req.query;
        const dlInfo = pendingDownloads.get(id);
        if (!dlInfo) return res.status(404).json({ error: 'Download not found' });
        
        pendingDownloads.delete(id);
        const { sessionId, items } = dlInfo;
        const session = getSession(sessionId);
        
        const archiveName = `download-${Date.now()}.zip`;
        const localZipPath = path.join(uploadsDir, archiveName);
        
        const output = fs.createWriteStream(localZipPath);
        const archive = archiver('zip', { zlib: { level: 5 } });
        
        const tempFiles = [];
        
        output.on('close', () => {
            res.download(localZipPath, archiveName, (err) => {
                try { fs.unlinkSync(localZipPath); } catch (e) {}
                for (const tmp of tempFiles) {
                    try { fs.unlinkSync(tmp); } catch (e) {}
                }
            });
        });
        
        archive.on('error', (err) => { 
            console.error(err);
            if (!res.headersSent) res.status(500).end();
        });
        archive.pipe(output);
        
        const client = await getClient(session);
        
        async function addToArchive(itemPath, itemType, zipPath) {
            if (itemType === 'file') {
                const tempPath = path.join(uploadsDir, `${Date.now()}-${uuidv4()}`);
                await client.downloadTo(tempPath, itemPath);
                tempFiles.push(tempPath);
                archive.file(tempPath, { name: zipPath });
            } else if (itemType === 'directory') {
                archive.append(null, { name: zipPath + '/' });
                const files = await client.list(itemPath);
                for (const f of files) {
                    const childPath = itemPath + '/' + f.name;
                    const childZipPath = zipPath + '/' + f.name;
                    await addToArchive(childPath, f.isDirectory ? 'directory' : 'file', childZipPath);
                }
            }
        }
        
        for (const item of items) {
            await addToArchive(item.path, item.type, path.basename(item.path));
        }
        
        await archive.finalize();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ FILE
app.get('/api/read-file', async (req, res) => {
    try {
        const { sessionId, filePath } = req.query;
        if (!sessionId || !filePath) return res.status(400).json({ error: 'Missing params' });
        
        const session = getSession(sessionId);
        const localPath = path.join(uploadsDir, `${Date.now()}-${uuidv4()}.txt`);
        
        try {
            const client = await getClient(session);
            await client.downloadTo(localPath, filePath);
        } catch (err) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await session.client.downloadTo(localPath, filePath);
        }
        
        const content = fs.readFileSync(localPath, 'utf-8');
        try { fs.unlinkSync(localPath); } catch (e) {}
        res.json({ content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// WRITE FILE
app.post('/api/write-file', async (req, res) => {
    try {
        const { sessionId, filePath, content } = req.body;
        if (!sessionId || !filePath) return res.status(400).json({ error: 'Missing params' });
        
        const session = getSession(sessionId);
        const localPath = path.join(uploadsDir, `${Date.now()}-${uuidv4()}.txt`);
        fs.writeFileSync(localPath, content || '');
        
        try {
            const client = await getClient(session);
            await client.uploadFrom(localPath, filePath);
        } catch (err) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await session.client.uploadFrom(localPath, filePath);
        }
        
        try { fs.unlinkSync(localPath); } catch (e) {}
        res.json({ message: 'Saved successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/upload', upload.array('files'), async (req, res) => {
    try {
        const { sessionId, dir } = req.body;
        if (!sessionId || !req.files) {
            if (req.files) req.files.forEach(f => { try { fs.unlinkSync(f.path); } catch (e) {} });
            return res.status(400).json({ error: 'sessionId and files are required' });
        }

        const session = getSession(sessionId);
        
        let client;
        try {
            client = await getClient(session);
            // simple test call
            await client.list(dir || '/');
        } catch (e) {
            if (session.client) { try { await session.client.close(); } catch (err) {} }
            client = session.client = await createClient(session.config);
        }
        
        for (const file of req.files) {
            // handle folder upload mapping (relativePaths can be passed from frontend)
            const relativePath = req.body[`path_${file.originalname}`] || file.originalname;
            const remotePath = (dir || '/') + '/' + relativePath;
            
            // Ensure parent dir exists if there's a subfolder
            if (relativePath.includes('/')) {
                const parts = relativePath.split('/');
                parts.pop(); // remove filename
                let cur = dir || '/';
                for (const p of parts) {
                    cur += '/' + p;
                    try { await client.ensureDir(cur); } catch(err){}
                }
            }
            
            await client.uploadFrom(file.path, remotePath);
            try { fs.unlinkSync(file.path); } catch (e) {}
        }

        res.json({ message: 'Files uploaded successfully' });
    } catch (err) {
        if (req.files) req.files.forEach(f => { try { fs.unlinkSync(f.path); } catch (e) {} });
        res.status(500).json({ error: err.message });
    }
});

// DUPLICATE
app.post('/api/duplicate', async (req, res) => {
    try {
        const { sessionId, targetPath } = req.body;
        if (!sessionId || !targetPath) return res.status(400).json({ error: 'Missing params' });
        
        const session = getSession(sessionId);
        let client;
        try {
            client = await getClient(session);
            await client.list('/');
        } catch(e) {
            if (session.client) { try { await session.client.close(); } catch (err) {} }
            client = session.client = await createClient(session.config);
        }
        
        // Determine destination path
        let destPath = targetPath;
        const dotIndex = targetPath.lastIndexOf('.');
        const timestamp = Date.now().toString().slice(-4);
        
        if (dotIndex > 0) {
            destPath = targetPath.substring(0, dotIndex) + '_copy_' + timestamp + targetPath.substring(dotIndex);
        } else {
            destPath = targetPath + '_copy_' + timestamp;
        }

        async function doCopy(srcPath, dstPath, itemType) {
            if (itemType === 'file') {
                const tmpPath = path.join(uploadsDir, `${Date.now()}-${uuidv4()}`);
                await client.downloadTo(tmpPath, srcPath);
                await client.uploadFrom(tmpPath, dstPath);
                try { fs.unlinkSync(tmpPath); } catch (e) {}
            } else {
                try { await client.ensureDir(dstPath); } catch(e){}
                const files = await client.list(srcPath);
                for (const f of files) {
                    await doCopy(srcPath + '/' + f.name, dstPath + '/' + f.name, f.isDirectory ? 'directory' : 'file');
                }
            }
        }
        
        // Determine type of targetPath
        let isDir = false;
        try {
            const parentDir = targetPath.substring(0, targetPath.lastIndexOf('/')) || '/';
            const files = await client.list(parentDir);
            const targetName = targetPath.substring(targetPath.lastIndexOf('/') + 1);
            const fileInfo = files.find(f => f.name === targetName);
            if (fileInfo && (fileInfo.type === 'd' || fileInfo.isDirectory)) {
                isDir = true;
            }
        } catch(e) {}
        
        await doCopy(targetPath, destPath, isDir ? 'directory' : 'file');
        res.json({ message: 'Duplicated successfully', destPath });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// COPY
app.post('/api/copy', async (req, res) => {
    try {
        const { sessionId, source, dest, type } = req.body;
        if (!sessionId || !source || !dest) return res.status(400).json({ error: 'Missing params' });
        
        const session = getSession(sessionId);
        let client;
        try {
            client = await getClient(session);
            await client.list('/');
        } catch(e) {
            if (session.client) { try { await session.client.close(); } catch (err) {} }
            client = session.client = await createClient(session.config);
        }
        
        async function doCopy(srcPath, dstPath, itemType) {
            if (itemType === 'file') {
                const tmpPath = path.join(uploadsDir, `${Date.now()}-${uuidv4()}`);
                await client.downloadTo(tmpPath, srcPath);
                await client.uploadFrom(tmpPath, dstPath);
                try { fs.unlinkSync(tmpPath); } catch (e) {}
            } else {
                try { await client.ensureDir(dstPath); } catch(e){}
                const files = await client.list(srcPath);
                for (const f of files) {
                    await doCopy(srcPath + '/' + f.name, dstPath + '/' + f.name, f.isDirectory ? 'directory' : 'file');
                }
            }
        }
        
        await doCopy(source, dest, type || 'file');
        res.json({ message: 'Copied successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/mkdir', async (req, res) => {
    try {
        const { sessionId, dir } = req.body;
        if (!sessionId || !dir) return res.status(400).json({ error: 'sessionId and dir are required' });

        const session = getSession(sessionId);

        try {
            const client = await getClient(session);
            await client.ensureDir(dir);
        } catch (mkErr) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await session.client.ensureDir(dir);
        }

        res.json({ message: 'Directory created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/delete', async (req, res) => {
    try {
        const { sessionId, filePath, type } = req.body;
        if (!sessionId || !filePath) return res.status(400).json({ error: 'sessionId and filePath are required' });

        const session = getSession(sessionId);

        const doDelete = async (client) => {
            if (type === 'directory') {
                await client.removeDir(filePath);
            } else {
                await client.remove(filePath);
            }
        };

        try {
            const client = await getClient(session);
            await doDelete(client);
        } catch (delErr) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await doDelete(session.client);
        }

        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/rename', async (req, res) => {
    try {
        const { sessionId, oldPath, newPath } = req.body;
        if (!sessionId || !oldPath || !newPath) return res.status(400).json({ error: 'sessionId, oldPath and newPath are required' });

        const session = getSession(sessionId);

        try {
            const client = await getClient(session);
            await client.rename(oldPath, newPath);
        } catch (renErr) {
            if (session.client) { try { await session.client.close(); } catch (e) {} }
            session.client = await createClient(session.config);
            await session.client.rename(oldPath, newPath);
        }

        res.json({ message: 'Renamed successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/stats', (req, res) => {
    const mem = process.memoryUsage();
    res.json({
        activeSessions: sessions.size,
        maxSessions: MAX_SESSIONS,
        sessionTimeout: `${SESSION_TIMEOUT / 60000} min`,
        memory: {
            rss: `${(mem.rss / 1024 / 1024).toFixed(1)} MB`,
            heapUsed: `${(mem.heapUsed / 1024 / 1024).toFixed(1)} MB`,
            heapTotal: `${(mem.heapTotal / 1024 / 1024).toFixed(1)} MB`
        }
    });
});

process.on('SIGINT', () => {
    console.log('\nShutting down... closing all FTP sessions.');
    for (const [id] of sessions) {
        destroySession(id);
    }
    process.exit(0);
});

process.on('SIGTERM', () => {
    for (const [id] of sessions) {
        destroySession(id);
    }
    process.exit(0);
});

app.listen(PORT, () => {
    console.log(`FTP File Manager running at http://localhost:${PORT}`);
    console.log(`Max sessions: ${MAX_SESSIONS} | Idle timeout: ${SESSION_TIMEOUT / 60000} min`);
});