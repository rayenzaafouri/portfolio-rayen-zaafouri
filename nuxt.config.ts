import { presetVuetify } from 'unocss-preset-vuetify'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-12-21',
  devtools: { enabled: true },
  

  // ssr: false,
  modules: ['@nuxt/fonts', '@unocss/nuxt', 'vuetify-nuxt-module', '@nuxt/eslint', '@nuxtjs/i18n', '@pinia/nuxt'],

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      meta: [
        { name: 'apple-mobile-web-app-title', content: "Rayen's Portfolio" },
      ],
      link: [
        { rel: 'stylesheet', href: '/layers.css' },
        { rel: 'icon', type: 'image/png', href: '/assets/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/assets/favicon.svg' },
        { rel: 'shortcut icon', href: '/assets/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/assets/apple-touch-icon.png' },
        { rel: 'manifest', href: '/assets/site.webmanifest' },
      ],
    },
  },

  css: [
    'assets/styles/main.scss',
  ],

  vuetify: {
    moduleOptions: {
      prefixComposables: ['useLayout'],
      styles: { configFile: 'assets/styles/settings.scss' },
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark', // default 'system' requires `ssr: false` to avoid hydration warnings
      },
    },
  },

  unocss: {
    presets: [
      presetVuetify({
        font: {
          heading: 'Roboto, sans-serif',
          body: 'Roboto, sans-serif',
          mono: '"Roboto Mono", sans-serif',
        },
        typography: 'md2',
        elevation: 'md2',
      }),
    ],
    safelist: [
      'font-heading', 'font-body', 'font-mono',
      ...Array.from({ length: 25 }, (_, i) => `elevation-${i}`),
      ...['', '-0', '-sm', '-lg', '-xl', '-pill', '-circle', '-shaped'].map(suffix => `rounded${suffix}`),
    ],
    outputToCssLayers: {
      cssLayerName: layer => layer === 'properties' ? null : `uno-${layer}`,
    },
  },

  eslint: {
    config: {
      import: {
        package: 'eslint-plugin-import-lite',
      },
    },
  },

  i18n: {
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts',
  },
})
