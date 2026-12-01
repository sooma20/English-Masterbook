import {defineConfig} from 'vite';
export default defineConfig({base:'./',build:{rollupOptions:{output:{manualChunks(id){
 if(id.includes('/node_modules/'))return 'vendor';
 if(/\/src\/(data\.ts|curriculum\/(catalog|examples|expansion)\.ts|grammar\/content\.ts|conversations\/content\.ts|placement\/content\.ts)$/.test(id))return 'curriculum';
}}}}});
