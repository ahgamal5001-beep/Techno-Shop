import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base is set to the repository name so the build works from
// https://ahgamal5001-beep.github.io/Techno-Shop/
export default defineConfig({
  base: '/Techno-Shop/',
  plugins: [react()],
})
