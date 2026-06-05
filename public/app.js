// ============ STATE ============
let currentSessionId = null;
let currentDir = '/';
let sessionsData = [];
let currentFiles = [];
let currentDirPath = '/';
let searchQuery = '';
let selectedFiles = new Set();
let clipboard = null; // { type: 'copy'|'cut', source: 'path', itemType: 'file'|'directory' }
let currentPage = 1;
let hasMoreFiles = true;
let isLoadingMore = false;
let totalFiles = 0;

// ============ DOM ============
const sessionsList = document.getElementById('sessionsList');
const sessionsListMobile = document.getElementById('sessionsListMobile');
const sessionBadge = document.getElementById('sessionBadge');
const welcomeScreen = document.getElementById('welcomeScreen');
const fileBrowser = document.getElementById('fileBrowser');
const breadcrumb = document.getElementById('breadcrumb');
const fileTableBody = document.getElementById('fileTableBody');
const emptyDir = document.getElementById('emptyDir');
const loadingIndicator = document.getElementById('loadingIndicator');
const btnRefresh = document.getElementById('btnRefresh');
const btnNewFolder = document.getElementById('btnNewFolder');
const btnUpload = document.getElementById('btnUpload');
const btnUploadFolder = document.getElementById('btnUploadFolder');
const fileInput = document.getElementById('fileInput');
const folderInput = document.getElementById('folderInput');
const toastContainer = document.getElementById('toastContainer');
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');

const selectAllCb = document.getElementById('selectAll');
const btnMultiDownload = document.getElementById('btnMultiDownload');
const btnPaste = document.getElementById('btnPaste');
const btnThemeToggle = document.getElementById('btnThemeToggle');
const btnViewToggle = document.getElementById('btnViewToggle');

// Bootstrap modals
const renameModal = new bootstrap.Modal(document.getElementById('renameModal'));
const mkdirModal = new bootstrap.Modal(document.getElementById('mkdirModal'));
const editorModal = new bootstrap.Modal(document.getElementById('editorModal'));

// Offcanvas
const offcanvasEl = document.getElementById('sidebarPanel');
const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);

// ============ LOCAL STORAGE ============
function saveSessionsToLocal() {
    const minSessions = sessionsData.map(s => s.id);
    localStorage.setItem('ftpSessions', JSON.stringify(minSessions));
}

// ============ SAVED CONNECTIONS ============
let savedConnections = JSON.parse(localStorage.getItem('savedConnections') || '[]');

function renderSavedConnections() {
    const list1 = document.getElementById('savedConnectionsList');
    const list2 = document.getElementById('savedConnectionsListMobile');
    
    if (savedConnections.length === 0) {
        const empty = `<div class="sb-empty"><i class="bi bi-slash-circle"></i><span>No saved connections</span></div>`;
        if (list1) list1.innerHTML = empty;
        if (list2) list2.innerHTML = empty;
        return;
    }
    
    const html = savedConnections.map((conn, index) => `
        <div class="session-item">
            <div class="session-info" onclick="loadSavedConnection(${index})">
                <span class="session-dot" style="background:#F59E0B;box-shadow:0 0 5px rgba(245,158,11,0.4);"></span>
                <span class="session-name" title="${escapeHtml(conn.name)}">${escapeHtml(conn.name)} <small style="opacity:0.6">${escapeHtml(conn.user)}@${escapeHtml(conn.host)}</small></span>
            </div>
            <button class="session-close" onclick="event.stopPropagation();deleteSavedConnection(${index})" title="Delete Saved Connection">
                <i class="bi bi-x"></i>
            </button>
        </div>
    `).join('');
    
    if (list1) list1.innerHTML = html;
    if (list2) list2.innerHTML = html;
}

function loadSavedConnection(index) {
    const conn = savedConnections[index];
    if (!conn) return;
    
    const isMobile = window.innerWidth < 992;
    const suffix = isMobile ? 'M' : '';
    const id = (name) => name + suffix;
    
    const el = document.getElementById(id('connName'));
    if (!el) return;

    document.getElementById(id('connName')).value = conn.name || '';
    document.getElementById(id('connHost')).value = conn.host || '';
    document.getElementById(id('connPort')).value = conn.port || '21';
    document.getElementById(id('connUser')).value = conn.user || '';
    document.getElementById(id('connProtocol')).value = conn.protocol || 'ftp';
    document.getElementById(id('connPass')).value = conn.password || '';
    
    document.getElementById(isMobile ? 'connectFormMobile' : 'connectForm').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
}
window.loadSavedConnection = loadSavedConnection;

function deleteSavedConnection(index) {
    savedConnections.splice(index, 1);
    localStorage.setItem('savedConnections', JSON.stringify(savedConnections));
    renderSavedConnections();
}
window.deleteSavedConnection = deleteSavedConnection;

function saveConnectionProfile(payload) {
    const existingIndex = savedConnections.findIndex(c => c.host === payload.host && c.user === payload.user && c.port === payload.port);
    if (existingIndex >= 0) {
        savedConnections[existingIndex] = payload;
    } else {
        savedConnections.push(payload);
    }
    localStorage.setItem('savedConnections', JSON.stringify(savedConnections));
    renderSavedConnections();
}

// ============ THEME & VIEW ============
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    btnThemeToggle.innerHTML = savedTheme === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
}
initTheme();

btnThemeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    btnThemeToggle.innerHTML = newTheme === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
});

function initViewMode() {
    const savedView = localStorage.getItem('viewMode') || 'list';
    if (savedView === 'grid') {
        document.getElementById('fileListContainer').classList.add('grid-view');
        btnViewToggle.innerHTML = '<i class="bi bi-list-ul"></i>';
    } else {
        document.getElementById('fileListContainer').classList.remove('grid-view');
        btnViewToggle.innerHTML = '<i class="bi bi-grid"></i>';
    }
}
initViewMode();

btnViewToggle.addEventListener('click', () => {
    const container = document.getElementById('fileListContainer');
    const isGrid = container.classList.toggle('grid-view');
    localStorage.setItem('viewMode', isGrid ? 'grid' : 'list');
    btnViewToggle.innerHTML = isGrid ? '<i class="bi bi-list-ul"></i>' : '<i class="bi bi-grid"></i>';
});

// ============ TOAST ============
function showToast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast-msg ${type}`;
    const icons = { success: 'bi-check-circle-fill', error: 'bi-exclamation-circle-fill', info: 'bi-info-circle-fill' };
    el.innerHTML = `<i class="bi ${icons[type] || icons.info}"></i><span>${message}</span>`;
    toastContainer.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 3500);
}

// ============ API ============
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Request failed');
    return data;
}

// ============ HELPERS ============
function formatFileSize(bytes) {
    if (bytes === 0 || bytes == null) return '-';
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + ' ' + sizes[i];
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch { return dateStr; }
}

function getFileIcon(name, type) {
    if (type === 'directory') return 'bi bi-folder-fill folder-icon';
    const ext = name.split('.').pop().toLowerCase();
    const map = {
        pdf:'bi bi-file-pdf', doc:'bi bi-file-word', docx:'bi bi-file-word',
        xls:'bi bi-file-excel', xlsx:'bi bi-file-excel',
        ppt:'bi bi-file-ppt', pptx:'bi bi-file-ppt',
        zip:'bi bi-file-zip', rar:'bi bi-file-zip', '7z':'bi bi-file-zip',
        tar:'bi bi-file-zip', gz:'bi bi-file-zip',
        jpg:'bi bi-file-image', jpeg:'bi bi-file-image', png:'bi bi-file-image',
        gif:'bi bi-file-image', svg:'bi bi-file-image', bmp:'bi bi-file-image', webp:'bi bi-file-image',
        mp3:'bi bi-file-music', wav:'bi bi-file-music', flac:'bi bi-file-music',
        mp4:'bi bi-file-play', avi:'bi bi-file-play', mkv:'bi bi-file-play', mov:'bi bi-file-play',
        js:'bi bi-filetype-js', ts:'bi bi-filetype-tsx', py:'bi bi-filetype-py',
        html:'bi bi-filetype-html', css:'bi bi-filetype-css', php:'bi bi-filetype-php',
        json:'bi bi-filetype-json', xml:'bi bi-filetype-xml', yml:'bi bi-file-code', yaml:'bi bi-file-code',
        md:'bi bi-filetype-md', txt:'bi bi-file-text', log:'bi bi-file-text',
        sh:'bi bi-terminal', bat:'bi bi-terminal',
        exe:'bi bi-gear', msi:'bi bi-gear', dll:'bi bi-gear',
        sql:'bi bi-database',
    };
    return (map[ext] || 'bi bi-file-earmark') + ' file';
}

function escapeHtml(str) {
    return str.replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');
}

function globToRegex(pattern) {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    return escaped.replace(/\*/g, '.*').replace(/\?/g, '.');
}

function isGlobPattern(q) {
    return q.includes('*') || q.includes('?');
}

function matchesSearch(name, query) {
    const lName = name.toLowerCase();
    const lQuery = query.toLowerCase();
    if (isGlobPattern(lQuery)) {
        try {
            return new RegExp('^' + globToRegex(lQuery) + '$', 'i').test(name);
        } catch { return lName.includes(lQuery); }
    }
    return lName.includes(lQuery);
}

function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    const safe = escapeHtml(text);
    if (isGlobPattern(query)) {
        try {
            const regStr = globToRegex(query);
            const match = text.match(new RegExp(regStr, 'i'));
            if (match) {
                const s = escapeHtml(text.substring(0, match.index));
                const m = escapeHtml(match[0]);
                const e = escapeHtml(text.substring(match.index + match[0].length));
                return s + '<span class="highlight">' + m + '</span>' + e;
            }
        } catch {}
        return safe;
    }
    const esc = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${esc})`, 'gi'), '<span class="highlight">$1</span>');
}

// ============ CONNECT ============
function handleConnect(e) {
    e.preventDefault();
    const form = e.target;
    const isMobile = form.id === 'connectFormMobile';
    const getId = (id) => document.getElementById(isMobile ? id + 'M' : id);

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span><span>Linking...</span>';

    const payload = {
        name: getId('connName').value,
        host: getId('connHost').value,
        port: parseInt(getId('connPort').value),
        user: getId('connUser').value,
        password: getId('connPass').value,
        protocol: getId('connProtocol').value
    };

    apiRequest('/api/connect', { method: 'POST', body: JSON.stringify(payload) })
        .then(async (data) => {
            showToast(`Connected to ${data.name}`, 'success');
            saveConnectionProfile(payload);
            currentSessionId = data.sessionId;
            currentDir = '/';
            if (isMobile) offcanvas.hide();
            await refreshSessions();
            showFileBrowser();
            await loadDirectory('/');
        })
        .catch(err => showToast(err.message, 'error'))
        .finally(() => {
            btn.disabled = false;
        btn.innerHTML = '<i class="bi bi-lightning-charge-fill"></i><span>Connect</span>';
        });
}

document.getElementById('connectForm').addEventListener('submit', handleConnect);
document.getElementById('connectFormMobile').addEventListener('submit', handleConnect);

// ============ SESSIONS ============
async function refreshSessions() {
    try {
        sessionsData = await apiRequest('/api/sessions');
        saveSessionsToLocal();
        renderSessions();
    } catch (err) {
        console.error('Failed to refresh sessions:', err);
    }
}

function renderSessions() {
    const count = sessionsData.length;
    sessionBadge.innerHTML = `<span class="status-dot"></span><span>${count} session${count !== 1 ? 's' : ''}</span>`;

    const html = count === 0
        ? '<div class="sb-empty"><i class="bi bi-slash-circle"></i><span>No active sessions</span></div>'
        : sessionsData.map(s => `
            <div class="session-item ${s.id === currentSessionId ? 'active' : ''}">
                <div class="session-info" onclick="switchSession('${s.id}')">
                    <span class="session-dot"></span>
                    <span class="session-name" title="${escapeHtml(s.name)}">${escapeHtml(s.name)}</span>
                </div>
                <button class="session-close" onclick="event.stopPropagation();disconnectSession('${s.id}')" title="Disconnect">
                    <i class="bi bi-x"></i>
                </button>
            </div>
        `).join('');

    sessionsList.innerHTML = html;
    sessionsListMobile.innerHTML = html;
}

async function switchSession(id) {
    currentSessionId = id;
    currentDir = '/';
    renderSessions();
    showFileBrowser();
    offcanvas.hide();
    await loadDirectory('/');
}
window.switchSession = switchSession;

async function disconnectSession(id) {
    try {
        await apiRequest('/api/disconnect', { method: 'POST', body: JSON.stringify({ sessionId: id }) });
        showToast('Disconnected', 'info');
        if (currentSessionId === id) { currentSessionId = null; showWelcome(); }
        await refreshSessions();
        if (!currentSessionId && sessionsData.length > 0) await switchSession(sessionsData[0].id);
    } catch (err) { showToast(err.message, 'error'); }
}
window.disconnectSession = disconnectSession;

// ============ VIEW ============
function showWelcome() {
    welcomeScreen.style.display = 'flex';
    fileBrowser.style.display = 'none';
}

function showFileBrowser() {
    welcomeScreen.style.display = 'none';
    fileBrowser.style.display = 'flex';
}

// ============ DIRECTORY ============
async function loadDirectory(dir, isLoadMore = false) {
    if (!currentSessionId) return;
    
    if (!isLoadMore) {
        currentDir = dir;
        searchQuery = searchInput.value || '';
        if (!searchQuery) {
            searchClear.style.display = 'none';
        }
        selectedFiles.clear();
        updateSelectionUI();
        
        currentPage = 1;
        hasMoreFiles = true;
        currentFiles = [];

        loadingIndicator.style.display = 'flex';
        fileTableBody.innerHTML = '';
        emptyDir.style.display = 'none';
    } else {
        if (!hasMoreFiles || isLoadingMore) return;
        isLoadingMore = true;
        
        const tr = document.createElement('tr');
        tr.id = 'loadMoreSpinner';
        tr.innerHTML = '<td colspan="7" class="text-center py-3"><span class="spinner-border spinner-border-sm text-secondary"></span></td>';
        fileTableBody.appendChild(tr);
    }

    try {
        const url = `/api/list?sessionId=${encodeURIComponent(currentSessionId)}&dir=${encodeURIComponent(dir)}&page=${currentPage}&limit=50&search=${encodeURIComponent(searchQuery)}`;
        const data = await apiRequest(url);
        
        if (isLoadMore) {
            const spinner = document.getElementById('loadMoreSpinner');
            if (spinner) spinner.remove();
            currentFiles = [...currentFiles, ...data.files];
        } else {
            currentFiles = data.files;
            currentDirPath = data.dir;
            renderBreadcrumb(data.dir);
        }
        
        totalFiles = data.pagination.total;
        
        if (data.pagination.page >= data.pagination.totalPages) {
            hasMoreFiles = false;
        } else {
            currentPage++;
        }
        
        renderFiles(isLoadMore ? data.files : currentFiles, data.dir, searchQuery, isLoadMore);
    } catch (err) {
        showToast(`Failed to load directory: ${err.message}`, 'error');
        if (!isLoadMore) {
            fileTableBody.innerHTML = '';
            currentFiles = [];
        }
    } finally {
        if (!isLoadMore) {
            loadingIndicator.style.display = 'none';
        }
        isLoadingMore = false;
    }
}

function renderBreadcrumb(dir) {
    const parts = dir.split('/').filter(Boolean);
    let html = `<li class="breadcrumb-item"><a href="#" onclick="event.preventDefault();navigateTo('/')"><i class="bi bi-house"></i></a></li>`;
    let path = '';
    parts.forEach((part, i) => {
        path += '/' + part;
        const isLast = i === parts.length - 1;
        if (isLast) {
            html += `<li class="breadcrumb-item active">${escapeHtml(part)}</li>`;
        } else {
            html += `<li class="breadcrumb-item"><a href="#" onclick="event.preventDefault();navigateTo('${path}')">${escapeHtml(part)}</a></li>`;
        }
    });
    breadcrumb.innerHTML = html;
}

function navigateTo(dir) {
    searchInput.value = '';
    searchQuery = '';
    searchClear.style.display = 'none';
    loadDirectory(dir);
}
window.navigateTo = navigateTo;

function toggleSelection(fp) {
    if (selectedFiles.has(fp)) selectedFiles.delete(fp);
    else selectedFiles.add(fp);
    updateSelectionUI();
}
window.toggleSelection = toggleSelection;

selectAllCb.addEventListener('change', (e) => {
    selectedFiles.clear();
    if (e.target.checked) {
        currentFiles.forEach(f => {
            const fp = (currentDirPath === '/' ? '/' : currentDirPath + '/') + f.name;
            selectedFiles.add(fp);
        });
    }
    document.querySelectorAll('.file-cb').forEach(cb => cb.checked = e.target.checked);
    updateSelectionUI();
});

function updateSelectionUI() {
    if (selectedFiles.size > 0) {
        btnMultiDownload.style.display = 'inline-block';
    } else {
        btnMultiDownload.style.display = 'none';
        selectAllCb.checked = false;
    }
    
    if (clipboard && clipboard.source) {
        btnPaste.style.display = 'inline-block';
    } else {
        btnPaste.style.display = 'none';
    }
}

function renderFiles(files, dir, query, append = false) {
    if (!append) {
        const prev = document.querySelector('.no-results');
        if (prev) prev.remove();

        if (files.length === 0 && !query) {
            emptyDir.style.display = 'flex';
            fileTableBody.innerHTML = '';
            return;
        }

        emptyDir.style.display = 'none';
    }

    let html = '';

    if (!append && dir !== '/' && !query) {
        const parent = dir.split('/').slice(0, -1).join('/') || '/';
        html += `<tr class="parent-dir" onclick="navigateTo('${parent}')">
            <td></td>
            <td><i class="bi bi-arrow-up file-icon"></i></td>
            <td><span class="file-name">..</span></td>
            <td class="d-none d-md-table-cell"></td>
            <td class="d-none d-lg-table-cell"></td>
            <td class="d-none d-lg-table-cell"></td>
            <td></td>
        </tr>`;
    }

    files.forEach(f => {
        const fp = (dir === '/' ? '/' : dir + '/') + f.name;
        const ico = getFileIcon(f.name, f.type);
        const isDir = f.type === 'directory';
        const name = highlightText(f.name, query);
        const isSelected = selectedFiles.has(fp);
        
        // Is editable? (text files)
        const ext = f.name.split('.').pop().toLowerCase();
        const editableExts = ['txt', 'md', 'js', 'json', 'html', 'css', 'py', 'php', 'sh', 'xml', 'yaml', 'yml', 'env', 'log', 'csv'];
        const canEdit = !isDir && editableExts.includes(ext);

        html += `<tr>
            <td><input type="checkbox" class="form-check-input file-cb" ${isSelected ? 'checked' : ''} onclick="event.stopPropagation(); toggleSelection('${fp}')"></td>
            <td><i class="${ico} file-icon"></i></td>
            <td>
                <span class="file-name ${f.type}" onclick="${isDir ? `navigateTo('${fp}')` : ''}" ${!isDir ? 'style="cursor:default"' : ''}>
                    ${name}
                </span>
            </td>
            <td class="d-none d-md-table-cell"><span class="file-size">${isDir ? '-' : formatFileSize(f.size)}</span></td>
            <td class="d-none d-lg-table-cell"><span class="file-date">${f.permissions || '-'}</span></td>
            <td class="d-none d-lg-table-cell"><span class="file-date">${formatDate(f.modifiedAt)}</span></td>
            <td class="text-end">
                <div class="file-actions">
                    <button class="btn-act" onclick="copyItem('${fp}', '${f.type}', 'copy')" title="Copy"><i class="bi bi-copy"></i></button>
                    <button class="btn-act" onclick="copyItem('${fp}', '${f.type}', 'cut')" title="Cut"><i class="bi bi-scissors"></i></button>
                    <button class="btn-act" onclick="duplicateItem('${fp}')" title="Duplicate"><i class="bi bi-files"></i></button>
                    ${canEdit ? `<button class="btn-act" onclick="editFile('${fp}', '${escapeHtml(f.name)}')" title="Edit"><i class="bi bi-pencil-square"></i></button>` : ''}
                    ${!isDir ? `<button class="btn-act" onclick="downloadFile('${fp}')" title="Download"><i class="bi bi-download"></i></button>` : ''}
                    <button class="btn-act" onclick="renameItem('${fp}','${escapeHtml(f.name)}')" title="Rename"><i class="bi bi-pencil"></i></button>
                    <button class="btn-act act-del" onclick="deleteItem('${fp}','${f.type}')" title="Delete"><i class="bi bi-trash"></i></button>
                </div>
            </td>
        </tr>`;
    });

    if (append) {
        fileTableBody.insertAdjacentHTML('beforeend', html);
    } else {
        fileTableBody.innerHTML = html;
    }

    if (!append && files.length === 0 && query) {
        const nr = document.createElement('div');
        nr.className = 'no-results';
        nr.innerHTML = `<i class="bi bi-search"></i><p class="small">No files matching "<strong>${escapeHtml(query)}</strong>"</p>`;
        document.getElementById('fileListContainer').appendChild(nr);
    }
}

const fileListContainerEl = document.getElementById('fileListContainer');
if (fileListContainerEl) {
    fileListContainerEl.addEventListener('scroll', () => {
        if (!currentSessionId || !hasMoreFiles || isLoadingMore) return;
        
        const { scrollTop, scrollHeight, clientHeight } = fileListContainerEl;
        if (scrollHeight - scrollTop <= clientHeight + 100) {
            loadDirectory(currentDir, true);
        }
    });
}

// ============ ADVANCED FILE OPS ============

function copyItem(fp, type, action) {
    clipboard = { source: fp, type: action, itemType: type };
    showToast(`${action === 'copy' ? 'Copied' : 'Cut'} ${fp.split('/').pop()}`, 'info');
    updateSelectionUI();
}
window.copyItem = copyItem;

btnPaste.addEventListener('click', async () => {
    if (!clipboard || !currentSessionId) return;
    
    const srcName = clipboard.source.split('/').pop();
    const dest = (currentDir === '/' ? '/' : currentDir + '/') + srcName;
    
    if (clipboard.source === dest) {
        showToast('Source and destination are the same', 'error');
        return;
    }
    
    const payload = {
        sessionId: currentSessionId,
        source: clipboard.source,
        dest: dest,
        type: clipboard.itemType
    };
    
    try {
        showToast('Pasting...', 'info');
        if (clipboard.type === 'cut') {
            await apiRequest('/api/rename', { method: 'PUT', body: JSON.stringify({ sessionId: currentSessionId, oldPath: clipboard.source, newPath: dest }) });
            clipboard = null;
        } else {
            await apiRequest('/api/copy', { method: 'POST', body: JSON.stringify(payload) });
        }
        showToast('Pasted successfully', 'success');
        updateSelectionUI();
        await loadDirectory(currentDir);
    } catch (err) {
        showToast(`Paste failed: ${err.message}`, 'error');
    }
});

btnMultiDownload.addEventListener('click', async () => {
    if (selectedFiles.size === 0 || !currentSessionId) return;
    
    const items = [];
    currentFiles.forEach(f => {
        const fp = (currentDirPath === '/' ? '/' : currentDirPath + '/') + f.name;
        if (selectedFiles.has(fp)) {
            items.push({ path: fp, type: f.type });
        }
    });
    
    try {
        showToast('Preparing download...', 'info');
        const data = await apiRequest('/api/prepare-download', { 
            method: 'POST', 
            body: JSON.stringify({ sessionId: currentSessionId, items }) 
        });
        
        const a = document.createElement('a');
        a.href = `/api/download-zip?id=${encodeURIComponent(data.downloadId)}`;
        a.download = '';
        document.body.appendChild(a);
        a.click();
        a.remove();
        
        selectedFiles.clear();
        selectAllCb.checked = false;
        document.querySelectorAll('.file-cb').forEach(cb => cb.checked = false);
        updateSelectionUI();
    } catch (err) {
        showToast(`Failed: ${err.message}`, 'error');
    }
});

// Editor
let currentEditingFile = null;
async function editFile(fp, name) {
    if (!currentSessionId) return;
    try {
        showToast('Loading file...', 'info');
        const data = await apiRequest(`/api/read-file?sessionId=${encodeURIComponent(currentSessionId)}&filePath=${encodeURIComponent(fp)}`);
        
        currentEditingFile = fp;
        document.getElementById('editorTitle').innerText = name;
        document.getElementById('editorTextarea').value = data.content;
        editorModal.show();
    } catch (err) {
        showToast(`Failed to read file: ${err.message}`, 'error');
    }
}
window.editFile = editFile;

document.getElementById('btnEditorSave').addEventListener('click', async () => {
    if (!currentEditingFile || !currentSessionId) return;
    const content = document.getElementById('editorTextarea').value;
    
    try {
        const btn = document.getElementById('btnEditorSave');
        btn.disabled = true;
        btn.innerText = 'Saving...';
        
        await apiRequest('/api/write-file', {
            method: 'POST',
            body: JSON.stringify({ sessionId: currentSessionId, filePath: currentEditingFile, content })
        });
        
        showToast('File saved', 'success');
        editorModal.hide();
        await loadDirectory(currentDir);
    } catch (err) {
        showToast(`Failed to save: ${err.message}`, 'error');
    } finally {
        const btn = document.getElementById('btnEditorSave');
        btn.disabled = false;
        btn.innerText = 'Save';
    }
});

async function duplicateItem(fp) {
    if (!currentSessionId) return;
    try {
        await apiRequest('/api/duplicate', { 
            method: 'POST', 
            body: JSON.stringify({ sessionId: currentSessionId, targetPath: fp }) 
        });
        showToast('Duplicated successfully', 'success');
        await loadDirectory(currentDir);
    } catch (err) {
        showToast(`Duplicate failed: ${err.message}`, 'error');
    }
}
window.duplicateItem = duplicateItem;

// ============ FILE OPS ============
function downloadFile(fp) {
    if (!currentSessionId) return;
    const a = document.createElement('a');
    a.href = `/api/download?sessionId=${encodeURIComponent(currentSessionId)}&filePath=${encodeURIComponent(fp)}`;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Download started', 'info');
}
window.downloadFile = downloadFile;

btnUpload.addEventListener('click', () => fileInput.click());
btnUploadFolder.addEventListener('click', () => folderInput.click());

async function handleUploads(files) {
    if (!files.length || !currentSessionId) return;

    const fd = new FormData();
    fd.append('sessionId', currentSessionId);
    fd.append('dir', currentDir);
    
    for (const file of files) {
        fd.append('files', file);
        if (file.webkitRelativePath) {
            fd.append(`path_${file.name}`, file.webkitRelativePath);
        }
    }
    
    try {
        showToast(`Uploading ${files.length} item(s)...`, 'info');
        const res = await fetch('/api/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        showToast(`Upload complete`, 'success');
    } catch (err) { 
        showToast(`Upload failed: ${err.message}`, 'error'); 
    }
    
    fileInput.value = '';
    folderInput.value = '';
    await loadDirectory(currentDir);
}

fileInput.addEventListener('change', (e) => handleUploads(e.target.files));
folderInput.addEventListener('change', (e) => handleUploads(e.target.files));

// Rename
let renameTarget = null;

function renameItem(fp, name) {
    renameTarget = { filePath: fp, currentName: name };
    const input = document.getElementById('renameInput');
    input.value = name;
    renameModal.show();
    setTimeout(() => {
        input.focus();
        const dot = name.lastIndexOf('.');
        input.setSelectionRange(0, dot > 0 ? dot : name.length);
    }, 300);
}
window.renameItem = renameItem;

document.getElementById('btnRenameConfirm').addEventListener('click', async () => {
    if (!renameTarget || !currentSessionId) return;
    const newName = document.getElementById('renameInput').value.trim();
    if (!newName || newName === renameTarget.currentName) { renameModal.hide(); return; }

    const old = renameTarget.filePath;
    const parent = old.substring(0, old.lastIndexOf('/')) || '/';
    const newPath = (parent === '/' ? '/' : parent + '/') + newName;

    try {
        await apiRequest('/api/rename', { method: 'PUT', body: JSON.stringify({ sessionId: currentSessionId, oldPath: old, newPath }) });
        showToast('Renamed', 'success');
        renameModal.hide();
        await loadDirectory(currentDir);
    } catch (err) { showToast(`Rename failed: ${err.message}`, 'error'); }
});

document.getElementById('renameInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btnRenameConfirm').click();
});

// New Folder
btnNewFolder.addEventListener('click', () => {
    document.getElementById('mkdirInput').value = '';
    mkdirModal.show();
    setTimeout(() => document.getElementById('mkdirInput').focus(), 300);
});

document.getElementById('btnMkdirConfirm').addEventListener('click', async () => {
    if (!currentSessionId) return;
    const name = document.getElementById('mkdirInput').value.trim();
    if (!name) { showToast('Enter a folder name', 'error'); return; }

    const dirPath = (currentDir === '/' ? '/' : currentDir + '/') + name;
    try {
        await apiRequest('/api/mkdir', { method: 'POST', body: JSON.stringify({ sessionId: currentSessionId, dir: dirPath }) });
        showToast('Folder created', 'success');
        mkdirModal.hide();
        await loadDirectory(currentDir);
    } catch (err) { showToast(`Failed: ${err.message}`, 'error'); }
});

document.getElementById('mkdirInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btnMkdirConfirm').click();
});

// Delete
async function deleteItem(fp, type) {
    const name = fp.split('/').pop();
    const msg = type === 'directory'
        ? `Delete folder "${name}" and all contents?`
        : `Delete "${name}"?`;
    if (!confirm(msg)) return;

    try {
        await apiRequest('/api/delete', { method: 'DELETE', body: JSON.stringify({ sessionId: currentSessionId, filePath: fp, type }) });
        showToast('Deleted', 'success');
        await loadDirectory(currentDir);
    } catch (err) { showToast(`Delete failed: ${err.message}`, 'error'); }
}
window.deleteItem = deleteItem;

// Refresh
btnRefresh.addEventListener('click', () => { if (currentSessionId) loadDirectory(currentDir); });

// ============ SEARCH ============
let searchTimer = null;

searchInput.addEventListener('input', e => {
    const q = e.target.value.trim();
    searchClear.style.display = q ? 'flex' : 'none';
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        searchQuery = q;
        loadDirectory(currentDir);
    }, 400);
});

searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClear.style.display = 'none';
    loadDirectory(currentDir);
    searchInput.focus();
});

// ============ DRAG & DROP ============
const fileListContainer = document.getElementById('fileListContainer');
fileListContainer.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileListContainer.style.background = 'rgba(212, 162, 78, 0.05)';
});
fileListContainer.addEventListener('dragleave', (e) => {
    e.preventDefault();
    fileListContainer.style.background = '';
});
fileListContainer.addEventListener('drop', (e) => {
    e.preventDefault();
    fileListContainer.style.background = '';
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleUploads(e.dataTransfer.files);
    }
});


// ============ SHORTCUTS ============
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (searchQuery && document.activeElement === searchInput) {
            searchInput.value = ''; searchQuery = ''; searchClear.style.display = 'none'; applySearch(''); return;
        }
    }
    if (e.key === 'F5' && currentSessionId) { e.preventDefault(); loadDirectory(currentDir); }
    if (e.key === 'f' && (e.ctrlKey || e.metaKey) && currentSessionId) { e.preventDefault(); searchInput.focus(); searchInput.select(); }
});

// ============ INIT ============
(async function init() {
    renderSavedConnections();

    await refreshSessions();
    if (sessionsData.length > 0) {
        currentSessionId = sessionsData[0].id;
        renderSessions();
        showFileBrowser();
        await loadDirectory('/');
    }
})();