import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/8e7cfe6a-7181-4b36-af8a-71004aeb2792/preview/',
  plugins: [react()],
  server: {
    port: 5116,
    host: '0.0.0.0',
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5116,
    }
  }
})
