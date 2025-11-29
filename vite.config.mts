// vite.config.mts
import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron/simple'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // <--- TAMBAHKAN BARIS INI
  plugins: [
    react(),
    electron({
      main: {
        entry: 'electron/main.ts',
        vite: {
          build: {
            rollupOptions: {
              external: ['@prisma/client', '.prisma/client'], 
            },
          },
        },
      },
      preload: {
        input: 'electron/preload.ts',
      },
      renderer: {}, 
    }),
  ],
})