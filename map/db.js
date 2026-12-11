// ---------- 初始化数据库 (IndexedDB 存储账号及绘图数据) ----------
const DB_NAME = 'WorldMapDB';
const DB_VERSION = 5;
const USERS_STORE = 'users';
const DRAFT_STORE = 'drafts'; // 存储用户的绘图canvas数据 (base64)

let db = null;

// ----- 数据库操作封装 -----
let dbPromise = null;   // 复用同一个连接，避免并发 open 互相覆盖

function openDB() {
    // 已打开且仍可用则直接复用
    if (db) return Promise.resolve(db);
    if (dbPromise) return dbPromise;

    // 注意：必须先建 Promise 再赋给 dbPromise。
    // 如果写成 `dbPromise = new Promise(executor)`，executor 内的 `dbPromise = null`
    // （如 onerror/onblocked）会在赋值前执行，随后外层赋值把它覆盖回旧 Promise，
    // 导致并发调用拿到不同的 Promise 实例、甚至 resolve 出 undefined。
    let settled = false;
    const promise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onerror = () => {
            if (dbPromise === promise) dbPromise = null;
            settled = true;
            reject(request.error);
        };
        request.onblocked = () => {
            if (dbPromise === promise) dbPromise = null;
            settled = true;
            reject(new Error('数据库升级被其他标签页阻塞，请关闭其他页面后重试'));
        };
        request.onsuccess = () => {
            const conn = request.result;
            // 只有当前没有有效连接时才赋值，避免把已关闭的旧连接重新赋回全局 db
            if (!db) db = conn;
            // 其它标签页要升级数据库时主动让路
            conn.onversionchange = () => {
                conn.close();
                if (db === conn) db = null;
                if (dbPromise === promise) dbPromise = null;
            };
            // 连接意外关闭时清掉引用，下次调用会重新打开
            conn.onclose = () => {
                if (db === conn) db = null;
                if (dbPromise === promise) dbPromise = null;
            };
            settled = true;
            // 并发复用的调用必须拿到同一个可用连接
            resolve(db || conn);
        };
        request.onupgradeneeded = (event) => {
            const dbRef = event.target.result;

            // users 表
            if (!dbRef.objectStoreNames.contains(USERS_STORE)) {
                const userStore = dbRef.createObjectStore(USERS_STORE, { keyPath: 'accountId' });
                userStore.createIndex('wechat', 'wechat', { unique: false });
            }

            // drafts 表
            if (!dbRef.objectStoreNames.contains(DRAFT_STORE)) {
                dbRef.createObjectStore(DRAFT_STORE, { keyPath: 'accountId' });
            }

            // textmarkers 表
            if (!dbRef.objectStoreNames.contains('textmarkers')) {
                dbRef.createObjectStore('textmarkers', { keyPath: 'accountId' });
            }

            // markers 表（重要！）
            if (!dbRef.objectStoreNames.contains('markers')) {
                dbRef.createObjectStore('markers', { keyPath: 'accountId' });
            }

            // archives 表
            if (!dbRef.objectStoreNames.contains('archives')) {
                const archiveStore = dbRef.createObjectStore('archives', { keyPath: 'archiveId' });
                archiveStore.createIndex('accountId', 'accountId', { unique: false });
            }
        };
    });

    // 赋值放在构造完成之后，executor 内的任何 dbPromise 操作都不会被外层覆盖
    if (!settled) dbPromise = promise;
    return promise;
}

// 统一入口：确保 db 可用（连接被关闭时自动重开），避免各处直接 tx 时抛 null 异常
// 用法：把函数体开头的裸 `db.transaction(...)` 换成 `(await requireDB()).transaction(...)`，
// 或在函数开头 `const dbRef = await requireDB();` 后用 dbRef。
async function requireDB() {
    if (!db) await openDB();
    if (!db) throw new Error('数据库连接不可用，请刷新页面后重试');
    return db;
}

// 生成10位数字ID
function generateAccountId() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

// 注册账号
async function registerUser(username, password, wechat) {
    if (!username || !password || !wechat) throw new Error('请填写完整信息');
    const accountId = generateAccountId();
    const user = { accountId, username, password, wechat, createTime: Date.now() };
    await requireDB();
    const tx = db.transaction([USERS_STORE], 'readwrite');
    const store = tx.objectStore(USERS_STORE);
    // 检查用户名是否已存在 (可选，简单检查重复用户名)
    const existing = await new Promise((res) => {
        const index = store.index('wechat');
        const req = index.get(wechat);
        req.onsuccess = () => res(req.result);
        req.onerror = () => res(null);
    });
    if (existing) throw new Error('该微信号已注册');
    await new Promise((res, rej) => {
        const req = store.add(user);
        req.onsuccess = () => res();
        req.onerror = () => rej(req.error);
    });
    return { accountId, username, wechat };
}

// 登录验证 - 通过用户名
async function loginByUsername(username, password) {
    const dbRef = await requireDB();
    const tx = dbRef.transaction([USERS_STORE], 'readonly');
    const store = tx.objectStore(USERS_STORE);
    let user = null;
    await new Promise((res) => {
        const req = store.openCursor();
        req.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
                if (cursor.value.username === username) {
                    user = cursor.value;
                    res();
                    return;
                }
                cursor.continue();
            } else {
                res();
            }
        };
    });
    if (!user) throw new Error('账号不存在');
    if (user.password !== password) throw new Error('密码错误');
    return user;
}

// 通过微信号找回密码
async function recoverPassword(wechat) {
    await requireDB();
    const tx = db.transaction([USERS_STORE], 'readonly');
    const store = tx.objectStore(USERS_STORE);
    const index = store.index('wechat');
    const user = await new Promise((res) => {
        const req = index.get(wechat);
        req.onsuccess = () => res(req.result);
        req.onerror = () => res(null);
    });
    if (!user) throw new Error('未找到该微信号绑定的账号');
    return user.password;
}

// 更改密码
async function changePassword(accountId, oldPassword, newPassword) {
    await requireDB();
    const tx = db.transaction([USERS_STORE], 'readwrite');
    const store = tx.objectStore(USERS_STORE);
    const user = await new Promise((res) => {
        const req = store.get(accountId);
        req.onsuccess = () => res(req.result);
    });
    if (!user) throw new Error('账号不存在');
    if (user.password !== oldPassword) throw new Error('原密码错误');
    user.password = newPassword;
    await new Promise((res, rej) => {
        const req = store.put(user);
        req.onsuccess = () => res();
        req.onerror = () => rej(req.error);
    });
    return true;
}

// 注销账号（永久删除）- 接收参数版本
async function deleteAccount(accountId, password) {
    // 先验证密码
    const tx1 = db.transaction([USERS_STORE], 'readonly');
    const store1 = tx1.objectStore(USERS_STORE);
    const user = await new Promise((resolve) => {
        const req = store1.get(accountId);
        req.onsuccess = () => resolve(req.result);
    });

    if (!user) throw new Error('账号不存在');
    if (user.password !== password) throw new Error('密码错误');

    // 删除用户数据
    const storesToDelete = [USERS_STORE, DRAFT_STORE, 'textmarkers', 'markers'];

    for (const storeName of storesToDelete) {
        if (db.objectStoreNames.contains(storeName)) {
            const tx = db.transaction([storeName], 'readwrite');
            const store = tx.objectStore(storeName);
            await new Promise((resolve) => {
                const req = store.delete(accountId);
                req.onsuccess = () => resolve();
                req.onerror = () => resolve();
            });
        }
    }

    // archives 的主键是 archiveId，不是 accountId，
    // 必须按 accountId 索引逐条删除，否则用户注销后存档会残留。
    if (db.objectStoreNames.contains('archives')) {
        await new Promise((resolve) => {
            const tx = db.transaction(['archives'], 'readwrite');
            const store = tx.objectStore('archives');
            const req = store.openCursor();
            req.onsuccess = (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    if (cursor.value && cursor.value.accountId === accountId) {
                        cursor.delete();
                    }
                    cursor.continue();
                }
            };
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
            tx.onabort = () => resolve();
        });
    }

    return true;
}
// 保存绘图数据 (canvas base64)
async function saveDraft(accountId, imageDataUrl) {
    const tx = db.transaction([DRAFT_STORE], 'readwrite');
    const store = tx.objectStore(DRAFT_STORE);
    const draft = { accountId, imageDataUrl, updatedAt: Date.now() };
    store.put(draft);
    await txDone(tx);
}
async function loadDraft(accountId) {
    const tx = db.transaction([DRAFT_STORE], 'readonly');
    const store = tx.objectStore(DRAFT_STORE);
    const draft = await new Promise((res) => {
        const req = store.get(accountId);
        req.onsuccess = () => res(req.result);
    });
    return draft ? draft.imageDataUrl : null;
}

// 等待 IndexedDB 事务真正提交完成（否则事务可能被提前中止，数据静默丢失）
function txDone(tx) {
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('事务已中止'));
    });
}

async function saveTextMarkers(accountId, markers) {
    if (!db.objectStoreNames.contains('textmarkers')) return;
    const tx = db.transaction(['textmarkers'], 'readwrite');
    tx.objectStore('textmarkers').put({ accountId, markers });
    await txDone(tx);
}

async function loadTextMarkers(accountId) {
    if (!db.objectStoreNames.contains('textmarkers')) return [];
    const tx = db.transaction(['textmarkers'], 'readonly');
    const store = tx.objectStore('textmarkers');
    const res = await new Promise((r, j) => {
        const req = store.get(accountId);
        req.onsuccess = () => r(req.result);
        req.onerror = () => j(req.error);
    });
    return res ? (res.textMarkers || res.markers || []) : [];
}

async function saveMarkers(accountId, markers) {
    if (!db.objectStoreNames.contains('markers')) return;
    const tx = db.transaction(['markers'], 'readwrite');
    tx.objectStore('markers').put({ accountId, markers });
    await txDone(tx);
}
async function loadMarkers(accountId) {
    if (!db.objectStoreNames.contains('markers')) return [];
    const tx = db.transaction(['markers'], 'readonly');
    const store = tx.objectStore('markers');
    const res = await new Promise((r, j) => {
        const req = store.get(accountId);
        req.onsuccess = () => r(req.result);
        req.onerror = () => j(req.error);
    });
    return res ? (res.markers || []) : [];
}

// 生成存档ID
function generateArchiveId() {
    return 'archive_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

// 保存存档
// 说明：历史版本字段名不一致（markers vs markersData），这里同时写入两种键，
// 保证新旧代码都能读到，避免存档里的标注丢失。
async function saveArchive(accountId, name, iconDataUrl, mapDataUrl, markers, textMarkers) {
    if (!db.objectStoreNames.contains('archives')) {
        throw new Error('archives 存储不存在');
    }
    const tx = db.transaction(['archives'], 'readwrite');
    const store = tx.objectStore('archives');
    const archiveId = generateArchiveId();
    const markersArr = markers || [];
    const textMarkersArr = textMarkers || [];
    const archive = {
        archiveId,
        accountId,
        name,
        iconDataUrl: iconDataUrl || null,
        mapDataUrl,
        markers: markersArr,
        textMarkers: textMarkersArr,
        // 页面 (map.html) 实际读取的字段名
        markersData: markersArr,
        textMarkersData: textMarkersArr,
        createdAt: Date.now(),
        updatedAt: Date.now()
    };
    await new Promise((res, rej) => {
        const req = store.add(archive);
        req.onsuccess = () => res();
        req.onerror = () => rej(req.error);
    });
    return archive;
}

// 获取用户的所有存档
async function getUserArchives(accountId) {
    if (!db.objectStoreNames.contains('archives')) {
        return [];
    }
    const tx = db.transaction(['archives'], 'readonly');
    const store = tx.objectStore('archives');
    const archives = [];
    await new Promise((res) => {
        const req = store.openCursor();
        req.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
                if (cursor.value.accountId === accountId) {
                    archives.push(cursor.value);
                }
                cursor.continue();
            } else {
                res();
            }
        };
    });
    return archives.sort((a, b) => b.updatedAt - a.updatedAt);
}

// 删除存档
async function deleteArchive(archiveId) {
    if (!db.objectStoreNames.contains('archives')) {
        throw new Error('archives 存储不存在');
    }
    const tx = db.transaction(['archives'], 'readwrite');
    const store = tx.objectStore('archives');
    await new Promise((res, rej) => {
        const req = store.delete(archiveId);
        req.onsuccess = () => res();
        req.onerror = () => rej(req.error);
    });
}

// 获取单个存档
async function getArchive(archiveId) {
    if (!db.objectStoreNames.contains('archives')) return null;
    const tx = db.transaction(['archives'], 'readonly');
    const store = tx.objectStore('archives');
    return await new Promise((resolve) => {
        const req = store.get(archiveId);
        req.onsuccess = () => resolve(req.result);
    });
}

// 更新存档
// 兼容两种字段名：页面传 markersData/textMarkersData，老代码传 markers/textMarkers，
// 统一归一化后同时写两份，避免其中一方读到空数组。
async function updateArchive(archiveId, updates) {
    if (!db.objectStoreNames.contains('archives')) {
        throw new Error('archives 存储不存在');
    }
    const archive = await getArchive(archiveId);
    if (!archive) throw new Error('存档不存在');

    const patch = Object.assign({}, updates);
    if ('markersData' in patch || 'markers' in patch) {
        const m = patch.markersData || patch.markers || [];
        patch.markers = m;
        patch.markersData = m;
    }
    if ('textMarkersData' in patch || 'textMarkers' in patch) {
        const t = patch.textMarkersData || patch.textMarkers || [];
        patch.textMarkers = t;
        patch.textMarkersData = t;
    }

    Object.assign(archive, patch, { updatedAt: Date.now() });
    const tx = db.transaction(['archives'], 'readwrite');
    const store = tx.objectStore('archives');
    await new Promise((resolve, reject) => {
        const req = store.put(archive);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
    });
    return archive;
}

// 复制存档
async function duplicateArchive(archiveId, newName) {
    if (!db.objectStoreNames.contains('archives')) {
        throw new Error('archives 存储不存在');
    }
    const tx = db.transaction(['archives'], 'readonly');
    const store = tx.objectStore('archives');
    const archive = await new Promise((res) => {
        const req = store.get(archiveId);
        req.onsuccess = () => res(req.result);
    });
    if (!archive) throw new Error('存档不存在');

    const markers = JSON.parse(JSON.stringify(archive.markersData || archive.markers || []));
    const textMarkers = JSON.parse(JSON.stringify(archive.textMarkersData || archive.textMarkers || []));

    const newArchive = {
        archiveId: generateArchiveId(),
        accountId: archive.accountId,
        name: newName || (archive.name ? archive.name + ' 副本' : '未命名存档 副本'),
        mapDataUrl: archive.mapDataUrl,
        markers: markers,
        textMarkers: textMarkers,
        markersData: markers,
        textMarkersData: textMarkers,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        iconDataUrl: archive.iconDataUrl
    };

    const writeTx = db.transaction(['archives'], 'readwrite');
    const writeStore = writeTx.objectStore('archives');
    await new Promise((res, rej) => {
        const req = writeStore.add(newArchive);
        req.onsuccess = () => res();
        req.onerror = () => rej(req.error);
    });
    return newArchive;
}


// ========== 导出所有函数 ==========
export function getDB() {
    return db;
}

export {
    openDB,
    registerUser,
    loginByUsername,
    recoverPassword,
    changePassword,
    deleteAccount,
    saveDraft,
    loadDraft,
    saveTextMarkers,
    loadTextMarkers,
    saveMarkers,
    loadMarkers,
    saveArchive,
    getUserArchives,
    getArchive,
    updateArchive,
    deleteArchive,
    duplicateArchive
};
