import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import babel from 'vite-plugin-babel';
import { fileURLToPath } from 'node:url';

const extensions = [
  '.web.tsx',
  '.web.ts',
  '.web.jsx',
  '.web.js',
  '.mjs',
  '.js',
  '.mts',
  '.ts',
  '.jsx',
  '.tsx',
  '.json',
];

export default defineConfig({
  plugins: [
    react(),
    babel({
      include: [
        /[\\/]src[\\/]/,
        /[\\/]packages[\\/]/,
        /[\\/]node_modules[\\/]react-strict-dom[\\/]/,
      ],
      filter: /\.[cm]?[jt]sx?$/,
      babelConfig: {
        configFile: fileURLToPath(
            new URL('./babel.config.js', import.meta.url)
        ),
        babelrc: false,
      },
    }),
  ],
  resolve: {
    extensions,
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    rolldownOptions: {
      resolve: { extensions },
    },
  },
});