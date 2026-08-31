# Correção Vercel 404 — checklist técnico

- [x] Auditar package.json, vite.config.ts, template.json, vercel.json e referências a public/server.
- [x] Confirmar o diretório raiz e a saída efetiva do build.
- [x] Corrigir apenas configuração de deploy, scripts ou metadados necessários.
- [x] Executar `pnpm run build` e confirmar `dist/index.html` em minúsculas.
- [x] Validar que a raiz `/` serve a página estática e que não há rewrite incorreto.
- [x] Salvar checkpoint final com a correção pronta para publicar.
