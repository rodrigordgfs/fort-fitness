/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL pública do site (ex.: https://www.fortfitness.com.br) — canonical, Open Graph e JSON-LD */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
