import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  base: '/demo/',

  server: {
    host: '0.0.0.0',

    allowedHosts: [
      'simorghai.electrokavir.com'
    ]
  }
})