import imageUrlBuilder from '@sanity/image-url';
import { createClient } from '@sanity/client';

// Creiamo un client manuale invece di usare quello "magico"
const client = createClient({
  projectId: 'gotke3c4', // Incolla qui il tuo projectId (lo trovi in astro.config.mjs)
  dataset: 'production',
  useCdn: false,
  apiVersion: '2023-03-20',
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}