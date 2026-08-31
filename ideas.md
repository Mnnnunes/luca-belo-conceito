# Direção criativa — Luca Belo Conceito

## Abordagens consideradas

### Abordagem 1 — Arquivo de Texturas
**Very Brief Intro:** Uma direção editorial e tátil que trata cada textura como assinatura visual, combinando luxo discreto, fotografia de beleza e composição de revista. O resultado deve parecer uma campanha de lifestyle autoral, não um site convencional de salão.

**Probability:** 0.07

### Abordagem 2 — Noite de Estúdio
**Very Brief Intro:** Uma atmosfera escura e cinematográfica, com contrastes intensos e detalhes metálicos mínimos para sugerir backstage, precisão e exclusividade. O foco recai sobre a silhueta, o movimento e o brilho natural dos fios.

**Probability:** 0.04

### Abordagem 3 — Galeria Íntima
**Very Brief Intro:** Um espaço contemporâneo, quente e silencioso, inspirado em galerias de arte e interiores de beleza sofisticados. A experiência privilegia respiro, materiais naturais e uma narrativa de cuidado individual.

**Probability:** 0.08

## Abordagem escolhida — Arquivo de Texturas

### Design Movement
Editorial beauty minimalism com referências de fotografia de moda, design suíço contemporâneo e direção de arte de revistas independentes. A página deve ter ritmo de editorial: cortes assimétricos, legendas técnicas, espaços de silêncio e imagens tratadas como matéria de marca.

### Core Principles
1. **Textura como identidade:** cachos, ondas, volume e movimento são protagonistas; nenhuma imagem deve parecer genérica ou excessivamente retocada.
2. **Luxo sem ostentação:** materiais escuros, off-white e bege quente sustentam a sofisticação; o dourado aparece apenas como uma linha, ponto ou acento.
3. **Precisão editorial:** tipografia, alinhamentos, margens e microcopy comunicam autoridade técnica sem excesso de explicação.
4. **Conversão com elegância:** o WhatsApp é sempre acessível, porém integrado ao sistema visual e nunca tratado como um botão promocional agressivo.

### Color Philosophy
O preto profundo cria o palco e transmite autoridade. Grafite e chumbo adicionam camadas, evitando a dureza de um preto absoluto contínuo. O off-white abre áreas de leitura e representa clareza, enquanto o bege quente aproxima a marca da pele, da fibra e do cuidado humano. O dourado é reservado para momentos de assinatura — uma regra fina, uma microetiqueta, um detalhe de hover — para que pareça precioso e não decorativo. A cor proprietária da marca será **Âmbar de Fibra (#C79B62)**, um dourado queimado discreto que remete ao brilho natural dos fios sob luz quente.

### Layout Paradigm
Composição editorial assimétrica, alternando blocos de texto alinhados à esquerda, imagens que escapam da grade e faixas horizontais de manifesto. O conteúdo não ficará preso a uma sequência de caixas centralizadas: a hero usa contraste entre texto e imagem, a autoridade usa uma dupla de alturas diferentes, os serviços funcionam como uma lista indexada e a galeria cria um mosaico vertical com proporções variadas.

### Signature Elements
- Microetiquetas em caixa alta com tracking amplo, como legendas de ensaio fotográfico.
- Linhas finas em Âmbar de Fibra para marcar transições e numerar etapas.
- Molduras recortadas e cantos chanfrados discretos nas imagens, reforçando a sensação de arquivo curado.

### Interaction Philosophy
A interface responde com contenção: imagens aproximam suavemente, linhas se expandem e botões confirmam o toque sem saltos. O hover revela informação adicional por contraste e deslocamento mínimo, nunca por efeitos chamativos. Links de contato são claros, mas preservam a sensação de convite pessoal.

### Animation
Entradas com fade e slide-up de 16–24px, escalonadas em 50ms entre itens. A hero usa uma revelação lenta de imagem e um deslocamento vertical quase imperceptível. Cards elevam 4px e recebem uma borda âmbar de baixa opacidade no hover. A galeria usa zoom máximo de 1.04 e overlay escuro suave. O header reduz altura e ganha fundo sólido após scroll. Todas as animações ficam abaixo de 300ms, exceto a entrada inicial da hero, e são desativadas ou reduzidas em `prefers-reduced-motion`.

### Typography System
- **Display:** Cormorant Garamond, em pesos 500–600, com itálico usado apenas para uma palavra de ênfase. Títulos grandes usam caixa alta com espaçamento compacto e quebras intencionais.
- **Interface e corpo:** Manrope, pesos 400–700, para leitura limpa, botões e navegação.
- **Hierarquia:** eyebrow de 10–11px com tracking de 0.22em; corpo de 15–18px com line-height 1.7; títulos de seção em `clamp(2.8rem, 7vw, 6.8rem)`; labels sempre curtos.

### Brand Essence
**Posicionamento:** Um estúdio autoral para quem quer entender, cuidar e valorizar a beleza natural dos próprios fios com técnica e personalidade. **Personalidade:** preciso, acolhedor, marcante.

### Brand Voice
Headlines soam como afirmações curtas, confiantes e sensoriais. CTAs são convites diretos, com calor humano e sem urgência artificial. Microcopy é observacional e técnico, nunca genérico.

Exemplo de headline: **“Seu cabelo não precisa caber. Precisa ser compreendido.”**

Exemplo de CTA: **“Vamos desenhar seu próximo movimento.”**

### Wordmark & Logo
O wordmark deve usar “LUCA BELO” em caixa alta com espaçamento generoso e “CONCEITO” menor abaixo, alinhado à esquerda. O símbolo de apoio será um monograma geométrico sem texto: duas curvas espelhadas formando uma espiral aberta, referência abstrata a uma mecha de cacho e às iniciais L/B. O símbolo será usado no header, no favicon e como selo de rodapé, sem transformar a navalha ou tesoura em elemento principal.

### Signature Brand Color
**Âmbar de Fibra — #C79B62.** Um dourado queimado, de baixa saturação, usado como assinatura de precisão, calor e acabamento.

## Decisões de conteúdo e edição

Os dados ausentes permanecem explicitamente editáveis como `[ENDEREÇO]`, `[HORÁRIO DE FUNCIONAMENTO]`, `SEU_INSTAGRAM` e `SEU_NUMERO_WHATSAPP`, sem inventar informações reais. Depoimentos não fornecidos aparecem somente como **DEMONSTRATIVOS**, conforme solicitado. Todas as imagens serão assets remotos persistentes do projeto, com `alt` descritivo e um array centralizado no componente para substituição posterior.
