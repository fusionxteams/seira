import fs from 'fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const isGhPages = process.env.GITHUB_PAGES === 'true'
const isWpTheme = process.env.WP_THEME === 'true'
const GH_PAGES_ROUTES = [
  'about',
  'services',
  'services/hair-treatments',
  'services/cosmetic-surgery',
  'services/anti-aging-solutions',
  'services/semi-permanent-makeup',
  'services/skin-treatments',
  'services/laser-treatments',
  'services/obesity-treatment',
  'services/acupuncture',
  'services/counselling',
  'services/physiotherapy',
  'services/general-physician',
  'services/reflexology',
  'gallery',
  'blogs',
  'contact',
]

export default defineConfig({
  base: isWpTheme ? './' : isGhPages ? '/seira/' : '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'prefix-public-images',
      transform(code, id) {
        if (isGhPages && /\.(tsx?|jsx?)$/.test(id)) {
          return code.replace(/(["'])\/images\//g, '$1/seira/images/')
        }
      },
    },
    {
      name: 'gh-pages-static-routes',
      closeBundle() {
        if (!isGhPages) return
        const distDir = path.resolve(__dirname, 'dist')
        const indexHtml = path.join(distDir, 'index.html')
        if (!fs.existsSync(indexHtml)) return
        fs.copyFileSync(indexHtml, path.join(distDir, '404.html'))
        for (const route of GH_PAGES_ROUTES) {
          const routeDir = path.join(distDir, route)
          fs.mkdirSync(routeDir, { recursive: true })
          fs.copyFileSync(indexHtml, path.join(routeDir, 'index.html'))
        }
      },
    },
  ],
  build: isWpTheme
    ? {
        outDir: path.resolve(__dirname, '../seira-wp-theme/seira-wellness/assets/dist'),
        emptyOutDir: true,
        copyPublicDir: false,
        manifest: true,
        rolldownOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/three')) return 'vendor-three'
              if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'vendor-gsap'
              if (id.includes('node_modules/motion')) return 'vendor-motion'
            },
          },
        },
      }
    : {
        rolldownOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/three')) return 'vendor-three'
              if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'vendor-gsap'
              if (id.includes('node_modules/motion')) return 'vendor-motion'
            },
          },
        },
      },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
