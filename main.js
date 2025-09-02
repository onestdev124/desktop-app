const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
let mainWindow;

app.commandLine.appendSwitch('ignore-certificate-errors', 'true');

app.whenReady().then(() => {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 800,
        icon: path.join(__dirname, 'assets', 'app.ico'),
        webPreferences: {
            nodeIntegration: true,
        },
    });

    const { navigationHistory } = mainWindow.webContents
    mainWindow.loadURL('https://suoq.cloud/desktop-app/kiosk');

    // Custom menu 
    const template = [
        {
            label: "File",
            submenu: [
                { label: "Reload", role: "reload" },
                { label: "Exit", role: "quit" },
            ]
        },
        {
            label: "View",
            submenu: [
                { label: "Full Screen", role: "togglefullscreen" },
            ]
        },
        {
            label: 'Navigation',
            submenu: [
                {
                    label: 'Back',
                    accelerator: 'Alt+Left',
                    click: () => {
                        if (navigationHistory.canGoBack()) {
                            navigationHistory.goBack()
                        }
                    }
                },
                {
                    label: 'Forward',
                    accelerator: 'Alt+Right',
                    click: () => {
                        if (navigationHistory.canGoForward()) {
                            navigationHistory.goForward()
                        }
                    }
                },
                { type: 'separator' },
                { label: 'Reload', role: 'reload' }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
