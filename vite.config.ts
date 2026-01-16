import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  root: path.join(__dirname, 'app/renderer'),
  base: './', // Important, this tell vite to This app will be loaded from a file, not a web server. look at the index.html file inside dist/renderer it has relative paths. /assets/index-BnpY9xos.js
  plugins: [react()],
  build: {
    outDir: '../../dist/renderer',
    emptyOutDir: true
  }
})
