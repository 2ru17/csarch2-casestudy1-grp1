import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// base is set to the repo name for GitHub Pages deployment.
// The live URL will be: https://<username>.github.io/csarch2-casestudy1-grp1/
export default defineConfig({
  base: '/csarch2-casestudy1-grp1/',
  plugins: [react()],
})
