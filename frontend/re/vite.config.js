import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/getproduct': 'http://localhost:1234',
      '/book': 'http://localhost:1234',
      '/getbookings': 'http://localhost:1234',
      '/addproduct': 'http://localhost:1234',
      '/deleteproduct': 'http://localhost:1234',
    }
  }
})
