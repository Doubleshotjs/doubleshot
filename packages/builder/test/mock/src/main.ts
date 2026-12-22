import { join } from 'node:path'

const EXIT_TIME = process.env.EXIT_TIME || 1000
const isElectron = process.env.DS_APP_TYPE === 'electron'
const rendererUrl = process.env.DS_RENDERER_URL || `file://${join(__dirname, '../index.html')}`

console.log(`DEBUG MODE ENV TEST: ${process.env.isDebug}`)

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function runElectronApp() {
  const { app, BrowserWindow } = await import('electron')

  // Run in the background so that local tests never steal focus from the active window
  if (process.platform === 'darwin')
    app.setActivationPolicy('accessory')

  console.log('This is electron app')

  const createWindow = async () => {
    const win = new BrowserWindow({
      show: false,
      width: 800,
      height: 600,
    })

    await win.loadURL(rendererUrl)
  }

  app.whenReady().then(async () => {
    await createWindow()

    // exit after 1 seconds, for testing purposes
    await sleep(Number(EXIT_TIME))
    app.quit()
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin')
      app.quit()
  })
}

if (isElectron) {
  runElectronApp()
}
else {
  console.log('This is node app')
}
