# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Aplikasi desktop Windows

Proyek ini juga dapat dijalankan sebagai aplikasi desktop melalui Electron.

```bash
npm install
npm run desktop:dev
```

Untuk membuat installer Windows 64-bit (NSIS):

```bash
npm run desktop:win
```

Installer akan dibuat di folder `release`. Untuk membuat build aplikasi tanpa installer, jalankan `npm run desktop:dir`.

## Quiz edukasi

Beranda menyediakan pilihan Quiz dan simulasi e-Voting. Soal, pilihan, kunci, dan penjelasan Quiz dapat diperbarui di `src/data/quizQuestions.ts`; gunakan empat pilihan dengan satu jawaban benar untuk setiap soal. Skor Quiz hanya tersimpan selama sesi dan tidak memengaruhi hasil voting. Setelah 120 detik tanpa aktivitas, sesi kembali ke beranda.

Pada Quiz, gunakan panah untuk melihat kembali pertanyaan yang sudah dijawab; jawabannya tetap terkunci. Panah berikutnya aktif setelah pertanyaan dijawab dan membuka hasil pada soal terakhir.
Suara jawaban benar dan salah menggunakan file lokal di `public/audio/sfx` dan berhenti saat berpindah pertanyaan atau keluar dari Quiz.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
