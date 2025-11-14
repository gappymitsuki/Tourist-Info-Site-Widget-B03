import { defineConfig } from 'vite';
import { resolve } from 'path';

// Vite configuration for building the widget as a browser-embeddable IIFE bundle
// 観光協会サイトに埋め込み可能なIIFEバンドルとしてビルドするためのVite設定
export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'GappyTouristInfoWidget',
      formats: ['iife'],
      fileName: () => 'gappy-tourist-info-widget.js',
    },
    rollupOptions: {
      // No external dependencies - everything bundled for standalone usage
      // すべて含めてスタンドアロンで動作するようにする
      external: [],
      output: {
        // Inline all assets (CSS) into the JS bundle for true single-file deployment
        // すべてのアセット（CSS）をJSバンドルにインライン化して、真の単一ファイルデプロイを実現
        inlineDynamicImports: true,
      },
    },
    outDir: 'dist',
    emptyOutDir: true,
    // Inline CSS into JS bundle
    // CSSをJSバンドルにインライン化
    cssCodeSplit: false,
  },
  server: {
    open: '/demo/index.html',
  },
  root: '.',
});
