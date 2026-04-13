// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   css: {
//     devSourcemap: true,
//   },
//   build: {
//     cssMinify: false, // Disable CSS minification to avoid lightningcss issues
//   },
// })


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  base: "./",   // 🔥 ADD THIS LINE (MOST IMPORTANT)

  css: {
    devSourcemap: true,
  },

  build: {
    cssMinify: false,
  },
})