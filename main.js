const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// 保持对窗口对象的全局引用
let mainWindow;

function createWindow() {
    // 创建浏览器窗口
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 800,
        minHeight: 600,
        frame: true,
        backgroundColor: '#000005',
        icon: path.join(__dirname, 'icon.ico'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            webSecurity: true
        },
        autoHideMenuBar: true,
        titleBarStyle: 'default'
    });

    // 加载index.html
    mainWindow.loadFile('index.html');

    // 窗口关闭时触发
    mainWindow.on('closed', function () {
        mainWindow = null;
    });

    // 设置菜单
    const menuTemplate = [
        {
            label: '电磁学实验室',
            submenu: [
                { label: '关于', click: () => showAbout() },
                { type: 'separator' },
                { label: '退出', accelerator: 'Alt+F4', click: () => app.quit() }
            ]
        },
        {
            label: '视图',
            submenu: [
                { label: '刷新', accelerator: 'CmdOrCtrl+R', click: () => mainWindow.reload() },
                { label: '全屏', accelerator: 'F11', click: () => mainWindow.setFullScreen(!mainWindow.isFullScreen()) },
                { type: 'separator' },
                { label: '放大', accelerator: 'CmdOrCtrl+Plus', click: () => mainWindow.webContents.setZoomLevel(mainWindow.webContents.getZoomLevel() + 0.5) },
                { label: '缩小', accelerator: 'CmdOrCtrl+-', click: () => mainWindow.webContents.setZoomLevel(mainWindow.webContents.getZoomLevel() - 0.5) },
                { label: '重置缩放', accelerator: 'CmdOrCtrl+0', click: () => mainWindow.webContents.setZoomLevel(0) }
            ]
        },
        {
            label: '帮助',
            submenu: [
                { label: '武汉大学物理学院', click: () => shell.openExternal('https://physics.whu.edu.cn/') },
                { label: 'USTC物理学院', click: () => shell.openExternal('https://physics.ustc.edu.cn/') },
                { type: 'separator' },
                { label: '开发者工具', accelerator: 'F12', click: () => mainWindow.webContents.toggleDevTools() }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(menuTemplate);
    Menu.setApplicationMenu(menu);
}

function showAbout() {
    const { dialog } = require('electron');
    dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: '关于',
        message: '电磁学仿真实验室',
        detail: '武汉大学物理科学与技术学院\n自强弘毅 · 求是拓新\n\n版本: 1.0.0\n\n30+电磁学仿真模块\n包含基础实验、高级模型、宇宙磁场等内容'
    });
}

// Electron初始化完成时触发
app.whenReady().then(createWindow);

// 所有窗口关闭时退出应用
app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// macOS点击dock图标时重新创建窗口
app.on('activate', function () {
    if (mainWindow === null) {
        createWindow();
    }
});

// 禁止打开新窗口（保持单窗口应用）
app.on('web-contents-created', (event, contents) => {
    contents.on('new-window', (event, navigationUrl) => {
        event.preventDefault();
        shell.openExternal(navigationUrl);
    });
});