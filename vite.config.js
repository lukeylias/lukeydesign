import { existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('.', import.meta.url))

// Favicons and the GitHub Pages domain file stay public. Everything else
// under public/ is archived portfolio media and is removed from dist so
// it is not published. To restore the portfolio site, stop using this
// plugin (and mount src/App.jsx again).
const publishedPublicFiles = new Set([
  'CNAME',
  'favicon.svg',
  'robots.txt',
  'icons/moustache-face-favicon-32.png',
  'icons/moustache-face-favicon-64.png',
  'icons/moustache-face-apple-touch-180.png',
])

function walkFiles(directory, files = []) {
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry)
    if (statSync(fullPath).isDirectory()) walkFiles(fullPath, files)
    else files.push(fullPath)
  }
  return files
}

function omitArchivedPortfolioAssets() {
  return {
    name: 'omit-archived-portfolio-assets',
    apply: 'build',
    closeBundle() {
      const publicRoot = join(root, 'public')
      const distRoot = join(root, 'dist')
      if (!existsSync(publicRoot) || !existsSync(distRoot)) return

      for (const filePath of walkFiles(publicRoot)) {
        const relativePath = relative(publicRoot, filePath).split('\\').join('/')
        if (publishedPublicFiles.has(relativePath)) continue
        const publishedPath = join(distRoot, relativePath)
        if (existsSync(publishedPath)) rmSync(publishedPath)
      }

      for (const directory of ['images', 'videos', 'icons/side-projects']) {
        rmSync(join(distRoot, directory), { recursive: true, force: true })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), omitArchivedPortfolioAssets()],
})
