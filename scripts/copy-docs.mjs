import { cp, mkdir } from 'node:fs/promises';

await mkdir('dist/docs', { recursive: true });
await cp(
  'docs/KLS-Zenko-Danmark-asbest-v3.pdf',
  'dist/docs/KLS-Zenko-Danmark-asbest-v3.pdf',
);
