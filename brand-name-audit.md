# Auditoria da troca de nome

As ocorrências do nome antigo foram localizadas apenas no conteúdo-fonte da landing page e nos metadados HTML; referências em logs não foram alteradas. O nome visível e os metadados foram atualizados para `Studio Essência`.

O `pnpm run check` e o `pnpm run build` passaram com sucesso, `dist/index.html` foi gerado e a captura da raiz confirmou o novo nome no cabeçalho, preservando a composição visual.
