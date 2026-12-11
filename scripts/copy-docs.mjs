import { cp, mkdir } from 'node:fs/promises';

await mkdir('dist/docs', { recursive: true });
const files = [
  'KLS-Zenko-Danmark-asbest.docx',
  'KLS-Zenko-Danmark-asbest.pdf',
];
for (const name of files) {
  await cp(`docs/${name}`, `dist/docs/${name}`);
}
await cp('docs/KLS-Zenko-Danmark-asbest.pdf', 'dist/docs/KLS-Zenko-Danmark-asbest-v3.pdf');
