import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { greeting } from './src/config/greeting'

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, '.', '').VITE_SITE_URL?.replace(/\/$/, '')
  const htmlText = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  return {
    plugins: [
      react(),
      {
        name: 'absolute-social-image',
        transformIndexHtml(html) {
          const withYear = html
            .replaceAll('__GREETING_YEAR__', htmlText(greeting.year))
            .replaceAll('__GREETING_OPENING_TITLE__', htmlText(greeting.openingTitle))
            .replaceAll('__GREETING_OPENING_INVITATION__', htmlText(greeting.openingInvitation))
          return siteUrl ? withYear.replace(/content="(?:\.\/|\/)social-preview\.png"/g, `content="${siteUrl}/social-preview.png"`) : withYear
        },
      },
    ],
    base: './',
  }
})
