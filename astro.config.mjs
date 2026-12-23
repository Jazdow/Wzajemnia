import { defineConfig } from 'astro/config';

// Po ustaleniu domeny dodaj tu `site: 'https://…'`. Wtedy strony dostaną też
// adres kanoniczny i odnośniki do wersji językowych dla wyszukiwarek.
export default defineConfig({
  devToolbar: { enabled: false },
});
