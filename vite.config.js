import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// PREVIEW_HOST is optional. Set it only to allow a preview proxy hostname.
const previewHost = process.env.PREVIEW_HOST

export default defineConfig({
  plugins: [react()],
  server: previewHost ? { allowedHosts: [previewHost] } : {},
})
