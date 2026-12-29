import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Frontend MVP only: no backend, no secrets, no deploy configuration here.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
