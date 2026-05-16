import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages（仓库名 Lancy.github.io）：站点根路径为 /Lancy.github.io/
export default defineConfig({
  base: '/Lancy.github.io/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  plugins: [react(), tailwindcss()],
})
