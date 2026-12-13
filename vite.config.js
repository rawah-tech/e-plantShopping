import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repository from /e-plantShopping/ rather than /.
export default defineConfig({
  base: '/e-plantShopping/',
  plugins: [react()],
})
