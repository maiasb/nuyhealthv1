import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { build, defineConfig, type Plugin } from 'vite'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/*
 * Pré-renderização da landing (SEO): depois do build do navegador, um build SSR de src/entry-server.tsx
 * gera o HTML da página com react-dom/server e o coloca dentro do #root do dist/index.html.
 * O navegador hidrata esse HTML (src/main.tsx). Fica num plugin para o `npm run build` continuar sendo
 * um só `vite build` (o workflow passa --base=/ direto para ele). As páginas legais não passam por aqui.
 */
function preRenderizar(): Plugin {
  let pagina = '', ehSsr = false
  return {
    name: 'nuy-pre-renderizar',
    apply: 'build',
    configResolved(c) { pagina = resolve(c.root, c.build.outDir, 'index.html'); ehSsr = !!c.build.ssr },
    async closeBundle(erro) {
      if (ehSsr || erro) return
      const saida = resolve(import.meta.dirname, 'node_modules/.tmp/pre-render')
      await build({
        configFile: false, root: import.meta.dirname, logLevel: 'warn', plugins: [react()],
        ssr: { noExternal: true }, // gsap e lenis empacotados junto: o Node não carrega os pacotes deles direto
        build: { ssr: 'src/entry-server.tsx', outDir: saida, emptyOutDir: true },
      })
      const { render } = await import(pathToFileURL(resolve(saida, 'entry-server.js')).href) as { render: () => string }
      const html = await readFile(pagina, 'utf8')
      const vazio = '<div id="root"></div>'
      if (!html.includes(vazio)) throw new Error(`pré-renderização: ${vazio} não encontrado em ${pagina}`)
      // função no replace: o HTML tem "R$" e o replace com texto trataria "$" como padrão especial
      await writeFile(pagina, html.replace(vazio, () => `<div id="root">${render()}</div>`))
      await rm(saida, { recursive: true, force: true })
    },
  }
}

// Várias páginas (multi-page): a landing em React e as duas páginas legais, que são HTML puro
// e continuam nos mesmos endereços (/politica-de-privacidade.html e /termos-de-uso.html).
export default defineConfig({
  plugins: [react(), tailwindcss(), preRenderizar()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        privacidade: resolve(import.meta.dirname, 'politica-de-privacidade.html'),
        termos: resolve(import.meta.dirname, 'termos-de-uso.html'),
      },
    },
  },
  server: {
    // só para comparar lado a lado no desenvolvimento: /estatico/ mostra a versão de referência (site/),
    // servida em localhost:5510, na mesma origem que a versão React
    proxy: { '/estatico': { target: 'http://localhost:5510', rewrite: p => p.replace(/^\/estatico/, '') } },
  },
  preview: {
    proxy: { '/estatico': { target: 'http://localhost:5510', rewrite: p => p.replace(/^\/estatico/, '') } },
  },
})
