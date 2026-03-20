import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '')
  const apiKey = (env.VITE_KINOPOISK_API_KEY || '').trim()
  const apiBase = (env.VITE_KINOPOISK_API_URL || 'https://api.poiskkino.dev').replace(/\/$/, '')

  // Отладка: проверка загрузки ключа (запусти: npm run dev)
  console.log('[vk-movies] .env root:', root)
  console.log('[vk-movies] API key loaded:', apiKey ? `yes (${apiKey.slice(0, 4)}...)` : 'NO!')
  console.log('[vk-movies] API base:', apiBase)

  // Плагин: middleware для прокси с гарантированной передачей API-ключа
  const apiProxyPlugin = apiKey
    ? {
        name: 'api-proxy',
        configureServer(server: import('vite').ViteDevServer) {
          server.middlewares.use('/api', async (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => {
            const urlPath = (req.url || '/').replace(/^\/api/, '') || '/'
            const sep = urlPath.includes('?') ? '&' : '?'
            const target = `${apiBase}${urlPath}${sep}token=${encodeURIComponent(apiKey)}`
            try {
              const r = await fetch(target, {
                headers: {
                  'X-API-KEY': apiKey,
                  Accept: 'application/json',
                  'User-Agent': 'Mozilla/5.0 (compatible; KinopoiskApp/1.0)',
                  Origin: 'https://poiskkino.dev',
                },
              })
              if (r.status !== 200) console.log('[vk-movies] Proxy', target, '->', r.status)
              res.statusCode = r.status
              res.setHeader('Content-Type', r.headers.get('Content-Type') || 'application/json')
              const text = await r.text()
              res.end(text)
            } catch (e) {
              res.statusCode = 500
              res.end(JSON.stringify({ error: String(e) }))
            }
          })
        },
      }
    : null

  // Для GitHub Pages: копируем index.html в 404.html для SPA-роутинга
  const ghPagesPlugin = mode === 'production'
    ? {
        name: 'gh-pages-404',
        async closeBundle() {
          const fs = await import('node:fs')
          const src = path.join(root, 'dist', 'index.html')
          const dest = path.join(root, 'dist', '404.html')
          if (fs.existsSync(src)) fs.copyFileSync(src, dest)
        },
      }
    : null

  return {
    base: mode === 'production' ? '/vk-movies/' : '/',
    plugins: [react(), apiProxyPlugin, ghPagesPlugin].filter(Boolean),
    define: apiKey ? { 'import.meta.env.VITE_KINOPOISK_API_KEY': JSON.stringify(apiKey) } : {},
  }
})
