import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sanity from '@sanity/astro'; // <-- Assicurati che ci sia questo!

export default defineConfig({
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sanity({
      projectId: "gotke3c4", // Incolla il projectId che trovi nel file sanity.config.ts dentro la cartella studio
      dataset: "production",
      useCdn: false,
      apiVersion: '2023-03-20',
    }),
  ],
});