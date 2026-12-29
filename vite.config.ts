import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Connect, type Plugin } from 'vite'

// Local only: answer /api/ordering and /api/reviews with the real Netlify
// functions, so previews behave like the live site.
const functions = (): Plugin => {
  const mount = (use: Connect.Server) =>
    use.use(async (req, res, next) => {
      const { url = '' } = req as unknown as { url?: string }
      const name = url.match(/^\/api\/(ordering|reviews)(\?|$)/)?.[1]
      if (!name) return next()
      const file = new URL(`./netlify/functions/${name}.mts`, import.meta.url).href
      const { default: handler } = await import(/* @vite-ignore */ file)
      const out: Response = await handler(new Request(`http://localhost${url}`))
      res.statusCode = out.status
      res.setHeader('content-type', 'application/json')
      res.end(await out.text())
    })
  return {
    name: 'local-functions',
    configureServer: (s) => void mount(s.middlewares),
    configurePreviewServer: (s) => {
      mount(s.middlewares)
      // Serve the prebuilt pages the way Netlify does: /menu gets its own HTML,
      // and an address that doesn't exist gets 404.html with a 404 status.
      s.middlewares.use(async (raw, res, next) => {
        const req = raw as unknown as { url?: string; method?: string }
        const path = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(/\/$/, '')
        if (path === '' || path.includes('.') || path.includes('..')) return next()
        const { readFile } = await import(/* @vite-ignore */ 'node:fs/promises' as string)
        const dist = new URL('./dist/', import.meta.url)
        const page = await readFile(new URL(`.${path}/index.html`, dist)).catch(() => null)
        res.statusCode = page ? 200 : 404
        res.setHeader('content-type', 'text/html; charset=utf-8')
        res.end(page ?? (await readFile(new URL('./404.html', dist))))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), functions()],
  build: {
    assetsInlineLimit: 0,
  },
})
