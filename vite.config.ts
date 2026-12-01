import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const defaultAllowedHosts = ['localhost', '127.0.0.1', '::1']

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const allowExternalHost = env.VITE_DEV_ALLOW_NETWORK === 'true'
  const extraAllowedHosts = (env.VITE_DEV_ALLOWED_HOSTS ?? '')
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean)

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],

    // Кэш и временные файлы Vite хранятся в проекте, а не в node_modules
    // потому что node_modules может быть symlink на readonly папку
    cacheDir: '.vite',

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    server: {
      // По умолчанию сервер доступен только локально.
      // Для доступа из локальной сети явно задайте VITE_DEV_ALLOW_NETWORK=true.
      host: allowExternalHost ? '0.0.0.0' : '127.0.0.1',
      port: 5173,
      allowedHosts: [...new Set([...defaultAllowedHosts, ...extraAllowedHosts])],
      hmr: {
        overlay: false,
      },
      // Временные файлы сервера в .vite вместо node_modules/.vite-temp
      fs: {
        cachedChecks: false,
      },
    },

    // Оптимизация зависимостей в локальную папку
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          privacy: path.resolve(__dirname, 'privacy/index.html'),
          terms: path.resolve(__dirname, 'terms/index.html'),
          consentPersonalData: path.resolve(__dirname, 'consent-personal-data/index.html'),
          notFound: path.resolve(__dirname, '404.html'),
          cakeAndShapeCase: path.resolve(__dirname, 'cases/cake-and-shape/index.html'),
          eisProcurementAnalyzerCase: path.resolve(__dirname, 'cases/eis-procurement-analyzer/index.html'),
          websiteImprovement: path.resolve(__dirname, 'dorabotka-sajta/index.html'),
          websiteAudit: path.resolve(__dirname, 'audit-sajta/index.html'),
          websiteLaunch: path.resolve(__dirname, 'razrabotka-sajta/index.html'),
          webApplicationDevelopment: path.resolve(__dirname, 'razrabotka-veb-prilozhenij/index.html'),
          legalEngineering: path.resolve(__dirname, 'legal-engineering/index.html'),
          etrn: path.resolve(__dirname, 'etrn/index.html'),
          articles: path.resolve(__dirname, 'articles/index.html'),
          legalEngineeringFormAuditArticle: path.resolve(__dirname, 'articles/pochemu-odnoj-galochki-nedostatochno/index.html'),
          siteNoLeadsArticle: path.resolve(__dirname, 'articles/pochemu-sajt-ne-prinosit-zayavki/index.html'),
          webServiceOrPersonalAccountArticle: path.resolve(__dirname, 'articles/kogda-biznesu-nuzhen-veb-servis-ili-lichnyj-kabinet/index.html'),
          wordpressOrCustomDevelopmentArticle: path.resolve(__dirname, 'articles/wordpress-ili-individualnaya-razrabotka/index.html'),
          projectPreparationArticle: path.resolve(__dirname, 'articles/podgotovka-k-razrabotke-sajta-ili-veb-prilozheniya/index.html'),
        },
      },
    },

    optimizeDeps: {
      // Временная папка для оптимизированных зависимостей
      cacheDir: '.vite',
    },
  }
})
