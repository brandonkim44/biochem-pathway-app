import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // The site is served from https://<user>.github.io/biochem-pathway-app/ on GitHub Pages.
  base: '/biochem-pathway-app/',
  plugins: [react(), tailwindcss()],
  server: {
    // Hot module replacement: apply edits in the browser without a manual refresh.
    hmr: true,
    // Poll for file changes. Native file-system events are unreliable in some folders
    // (iCloud-synced Documents, network drives, containers), which is a common reason
    // edits don't show up until the server is restarted.
    watch: {
      usePolling: true,
      interval: 150,
    },
  },
})
