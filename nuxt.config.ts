export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2026-07-01",
  modules: ["@nuxt/icon"],
  imports: { autoImport: false },
  typescript: { strict: true },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "Diceroom",
      htmlAttrs: { lang: "en" },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Peer-to-peer dice parlor. No server, no accounts: rolls travel straight between browsers.",
        },
        { name: "theme-color", content: "#0a0604" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
        },
      ],
    },
  },
  // the app ships as a static SPA, so icons must be bundled rather than
  // fetched from the iconify API at runtime; the die icons live in a ts
  // module, which the default scan does not cover
  icon: { clientBundle: { scan: { globInclude: ["app/**/*.{vue,ts}"] } } },
});
