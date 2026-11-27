import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ── Security headers ──────────────────────────────────────────────────────────
// Base set — used by both dev and prod-like (preview) servers
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  // Production-grade CSP — matches vercel.json. Only origins actually used:
  // fonts (style/font), dummyjson API (connect) + its CDN (img).
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://cdn.dummyjson.com https://*.dummyjson.com; connect-src 'self' https://dummyjson.com https://*.dummyjson.com; frame-ancestors 'none'",
};

// Dev server needs the looser CSP: HMR websocket + injected inline scripts
const devHeaders = {
  ...securityHeaders,
  'Content-Security-Policy': securityHeaders['Content-Security-Policy'].replace(
    "script-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  ),
  'Cache-Control': 'public, max-age=3600',
};

export default defineConfig({
  plugins: [react()],

  server: {
    headers: devHeaders,
    hmr: {
      timeout: 30000,
      protocol: 'ws',
    },
  },

  preview: {
    headers: securityHeaders,
  },

  build: {
    chunkSizeWarningLimit: 600,
    minify: 'esbuild',
    target: 'esnext',
    // Drop console statements in production
    esbuildOptions: {
      drop: ['console', 'debugger'],
      keepNames: true,
    },
    sourcemap: false,
    rollupOptions: {
      output: {
        // Chunking manuel — sépare les vendors lourds
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          // lenis est chargé dynamiquement (progressive enhancement) —
          // le laisser au split naturel de Rollup, pas dans le vendor eager
          if (id.includes('node_modules/lenis/')) {
            return;
          }

          if (id.includes('node_modules/react/')) {
            return 'react';
          }

          if (id.includes('node_modules/react-dom/')) {
            return 'react-dom';
          }

          if (id.includes('node_modules/react-router')) {
            return 'react-router';
          }

          if (id.includes('node_modules/zustand/')) {
            return 'zustand';
          }

          if (id.includes('node_modules/framer-motion/')) {
            return 'framer-motion';
          }

          // Regrouper les autres petits modules ensemble
          return 'vendor';
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },

  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'zustand', 'framer-motion'],
  },
  css: {
    devSourcemap: true,
  },
});
