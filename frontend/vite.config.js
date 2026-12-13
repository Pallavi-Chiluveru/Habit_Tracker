import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiOrigin = (env.VITE_API_BASE_URL || '').trim()

  if (command === 'build') {
    if (!apiOrigin) {
      throw new Error('Set VITE_API_BASE_URL to the backend origin before building the frontend.')
    }
    let apiUrl
    try {
      apiUrl = new URL(apiOrigin)
    } catch {
      throw new Error('VITE_API_BASE_URL must be a valid absolute URL, without a trailing /api path.')
    }
    if (apiUrl.pathname !== '/' || apiUrl.search || apiUrl.hash) {
      throw new Error('VITE_API_BASE_URL must be the backend origin only, without a path or query string.')
    }
    if (apiUrl.protocol !== 'https:' && mode === 'production') {
      throw new Error('Production VITE_API_BASE_URL must use HTTPS.')
    }
    if (mode === 'production' && ['localhost', '127.0.0.1', '::1'].includes(apiUrl.hostname)) {
      throw new Error('Production VITE_API_BASE_URL cannot point to localhost.')
    }
  }

  return {
    devtools: { apply: 'serve' },
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: env.HABITFLOW_API_PROXY_TARGET || 'http://127.0.0.1:5000',
          changeOrigin: true,
          // The browser talks to Vite on its own origin in local development.
          // Avoid forwarding backend CORS headers that conflict with that same-origin request.
          configure: (proxy) => {
            proxy.on('proxyRes', (proxyRes) => {
              delete proxyRes.headers['access-control-allow-origin']
              delete proxyRes.headers['access-control-allow-credentials']
            })
          },
        },
      },
    },
  }
})
