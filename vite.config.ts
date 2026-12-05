import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const projectPaths = [
  '/',
  '/work/barengan',
  '/work/ide-segar',
  '/work/preorderku',
  '/work/pdc-production',
]

function normalizeSiteUrl(value: string) {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
  return new URL(withProtocol).origin
}

function seoFiles(siteUrl: string) {
  return {
    name: 'portfolio-seo-files',
    transformIndexHtml(html: string) {
      return html.replace(/__SITE_URL__/g, siteUrl)
    },
    closeBundle() {
      const urls = projectPaths
        .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
        .join('\n')
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        urls,
        '</urlset>',
        '',
      ].join('\n')

      writeFileSync(resolve('dist', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
      writeFileSync(resolve('dist', 'sitemap.xml'), sitemap)
    },
  }
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const configuredUrl =
    env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    'https://porto-website.invalid'
  const siteUrl =
    command === 'serve' && !env.VITE_SITE_URL
      ? 'http://localhost:5173'
      : normalizeSiteUrl(configuredUrl)

  return {
    plugins: [react(), seoFiles(siteUrl)],
    build: {
      target: 'es2020',
      cssCodeSplit: true,
    },
  }
})
