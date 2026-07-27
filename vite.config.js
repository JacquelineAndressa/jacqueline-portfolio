import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Nome exato do repositório no GitHub: precisa bater com
  // https://JacquelineAndressa.github.io/jacqueline-portfolio/
  base: '/jacqueline-portfolio/',
})
