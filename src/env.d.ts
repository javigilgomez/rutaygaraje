/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_AMAZON_TAG?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
