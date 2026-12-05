import {defineConfig} from 'vite';
export default defineConfig({base:'./',plugins:[{name:'production-content-security-policy',apply:'build',transformIndexHtml(){return [{tag:'meta',attrs:{'http-equiv':'Content-Security-Policy',content:"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; font-src 'self'; worker-src 'self'; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'"},injectTo:'head-prepend'}]}}],build:{manifest:true,rollupOptions:{output:{manualChunks(id){
 if(id.includes('/node_modules/'))return 'vendor';
 if(/\/src\/(data\.ts|curriculum\/(catalog|examples|expansion)\.ts|grammar\/content\.ts|conversations\/content\.ts|placement\/content\.ts)$/.test(id))return 'curriculum';
}}}}});
