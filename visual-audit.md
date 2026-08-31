# Auditoria visual — primeira entrega

## Desktop

A composição editorial está consistente com Arquivo de Texturas: hero forte, alternância entre palco escuro e áreas de respiro, tipografia Cormorant Garamond + Manrope, índices e microlegendas, CTA integrado e navegação discreta. A imagem da hero e o símbolo de marca aparecem corretamente. Três assets adicionais estavam em estado de geração durante a captura e foram trocados no código por URLs persistentes v2; a substituição automática ainda deve concluir no serviço de geração.

## Ajustes aplicados

As legendas da galeria foram reforçadas com categorias de arquivo — textura, volume, definição, fibra, movimento, densidade e cuidado — e o bloco de serviços passou a explicitar a lógica de “Arquivo / sem tabela genérica”. O conteúdo de depoimentos permanece um estado reservado para relatos reais, sem inventar avaliações, notas ou clientes.

## Build

`pnpm run check` e `pnpm run build` concluíram sem erros. O build agora executa somente `vite build`, produzindo o frontend estático compatível com hospedagem de arquivos, sem empacotar o servidor do scaffold.
