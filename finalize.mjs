import { renameSync, copyFileSync, writeFileSync } from 'node:fs'
renameSync('dist/dev.html', 'dist/index.html')
for (const file of ['dev.html', 'main.tsx', 'App.tsx', 'HangingBadge.tsx', 'ProjectVisual.tsx', 'locales.ts', 'styles.css', 'vite.config.ts', 'tsconfig.json', 'package.json', 'finalize.mjs', 'README.md', 'portrait.jpg', 'favicon.svg']) {
  copyFileSync(file, 'dist/' + file)
}
writeFileSync('dist/.nojekyll', '')

