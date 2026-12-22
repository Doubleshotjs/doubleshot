import type { MicroserviceOptions } from '@nestjs/microservices'
import { NestFactory } from '@nestjs/core'
import { app } from 'electron'
import { ElectronIpcTransport } from '../../../dist'
import { AppModule } from './app.module'

async function bootstrap() {
  // Run in the background so that local tests never steal focus from the active window
  if (process.platform === 'darwin')
    app.setActivationPolicy('accessory')

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin')
      app.quit()
  })

  process.on('SIGTERM', () => {
    app.quit()
  })

  await app.whenReady()

  const nestApp = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      strategy: new ElectronIpcTransport(),
    },
  )

  await nestApp.listen()
  console.log('Electron is running')
}

bootstrap()
