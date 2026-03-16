import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
// Library build config — outputs distributable components
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        lib: {
            entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
            name: 'PrimeVueComponentLibrary',
            fileName: (format) => `index.${format}.js`,
        },
        rollupOptions: {
            // Externalize peer dependencies
            external: ['vue', 'primevue', '@primevue/themes', 'primeicons'],
            output: {
                globals: {
                    vue: 'Vue',
                    primevue: 'PrimeVue',
                },
            },
        },
    },
});
