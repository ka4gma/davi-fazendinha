# A Fazenda do Davi

Convite digital interativo do aniversário do Davi, em 10 de abril de 2027, no tema fazendinha inspirado no universo de Cocoricó. Mobile primeiro, em Vite, React, TypeScript, CSS Modules, Motion e Lucide.

## Rodar

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5183
npm run build      # checagem de tipos e build em dist/
npm run preview    # prévia do build em http://localhost:4183
npm test           # lógica da data, contagem, WhatsApp, mapa e personagens
npm run e2e        # fluxos no navegador (com a prévia no ar)
npm run art        # repinta as ilustrações em src/assets/art/
npm run personagens # recria as cópias limpas dos recortes
```

## Preencher os dados da festa

Tudo fica em `src/config/party.ts`. Depois de editar, rode `npm run build`.

| Campo | Formato | Enquanto estiver `null` |
|---|---|---|
| `time` | `"15:00"` | mostra `[HORÁRIO A DEFINIR]`; a contagem vai até a meia-noite do dia 10 |
| `venue` | texto | mostra `[LOCAL A DEFINIR]` |
| `address` | texto | mostra `[ENDEREÇO A DEFINIR]`; nenhum mapa é criado |
| `mapsUrl` | link do Google Maps (opcional) | o link é montado a partir do endereço |
| `whatsapp` | DDD + número, com ou sem `+55` | botão em estado de configuração, sem link |
| `photo` | `{ file: 'davi.jpg', alt: '...' }` | nenhuma foto na página do convite |

`photo` aceita um arquivo colocado em `public/personalizado/`: uma foto do Davi ou uma arte que a família tenha autorização para usar. Esse caminho está tipado, mas ainda não foi conferido visualmente com um arquivo real.

Os textos do `<title>`, da descrição e do Open Graph em `index.html` são estáticos. Se a data ou o nome mudarem, atualize-os também.

## Personagens (recortes fornecidos pela família)

Os recortes vieram do arquivo `recortes_cocorico_davi.zip`. O projeto não desenha, gera nem baixa personagens. Use somente imagens que a família possa usar: o próprio `LEIA-ME.txt` do pacote diz que são recortes automáticos de imagens de referência, e Cocoricó é obra protegida da TV Cultura. Resolva isso antes de publicar o convite.

- `public/assets/cocorico/`: originais, sem nenhuma alteração.
- `public/assets/cocorico/limpos/`: cópias usadas pelo site, geradas por `npm run personagens`. Saem o contorno branco de adesivo, os pedaços de figuras vizinhas e a sobra transparente. A cor dos pixels não muda; só o contorno ganha meia opacidade para amenizar o serrilhado.

| Personagem | Original | Tamanho limpo | Chegada | Convite | Festa |
|---|---|---|---|---|---|
| Júlio | `02_julio.png` | 205×228 | A | | F |
| Alípio | `01_touro_cocorico.png` | 392×491 | B | | L |
| Lilica (laço azul) | `05_galinha_laco_azul.png` | 106×219 | C | | G |
| Zazá (óculos) | `07_galinha_oculos.png` | 133×209 | I | | H |
| Lola (chapéu rosa) | `06_galinha_chapeu.png` | 137×206 | J | D | M |
| Astolfo (porquinho) | `04_porquinho.png` | 204×192 | K | E | |

A turma inteira abre o convite atrás da cerca e volta no paiol; ninguém aparece duas vezes na mesma cena. Os nomes Alípio, Lilica e Astolfo vêm de wikis de fãs (vistos em resumo de busca): confirme com a família. Lola (chapéu rosa) e Zazá (óculos) foram indicadas pela família. `03_touro.png` não é usado (mesmo cavalo do `01`, só a cabeça), e o nome `01_touro_cocorico.png` não bate com o desenho.

### Falas gravadas

Ao tocar num personagem, a gravação dele toca e o balão mostra o nome. Os áudios ficam em `public/assets/cocorico/vozes/` com o mesmo nome do PNG (`julio.mp3`, `alipio.mp3`, `porquinho.mp3`, `galinha-laco.mp3`, `galinha-chapeu.mp3`, `galinha-oculos.mp3`; também vale ogg, m4a, wav, webm e aac). A fala só toca ao toque, uma por vez, nunca sozinha. Sem arquivo, o personagem mostra o balão com o texto de `greet` (`src/config/characters.ts`).

As falas atuais foram cortadas do áudio "Voz dos Personagens Cocoricó" enviado pela família: `node tools/cut-voices.mjs "<áudio>"` refaz os cortes (tempos marcados à mão no próprio script; precisa do ffmpeg).

### Trocar ou acrescentar um recorte

1. Coloque o original em `public/assets/cocorico/`.
2. Registre em `characters` (`src/config/characters.ts`): `name`, `greet` (balão do toque), `file` e `source`.
3. Aponte um ponto para ele no campo `character` de `slots`.
4. `npm run personagens` e `npm run build`.

O build recusa PNG sem fundo transparente. Para trocar por versões em alta resolução, basta substituir o original e repetir o passo 4; depois confira posição e `ratio` (altura dividida pela largura da imagem).

A limpeza mantém só a maior figura de cada arquivo e descasca até 3 px claros do contorno. Em uma imagem nova, confira se nada do personagem se perdeu.

### Marcas de lugar

Em `npm run dev`, ponto com personagem mas sem arquivo limpo mostra um contorno com a letra e o nome esperado. Ponto com `character: null` e build publicado não mostram nada.

### Ajustar a composição

Cada ponto é uma entrada de `slots`:

| Campo | Efeito |
|---|---|
| `x`, `y` | posição: centro em relação ao meio da cena (ou à borda de `anchor`) e altura a partir do chão |
| `w`, `ratio` | largura do espaço e altura em relação à largura |
| `scale`, `fit`, `focus` | tamanho e enquadramento da imagem, sem deformar |
| `z`, `tilt`, `enter` | camada, inclinação e jeito de surgir |
| `front` | segunda camada do mesmo arquivo na frente do obstáculo, recortada por `clip-path` (não usada hoje: os recortes não têm mãos) |
| `wide` | valores próprios para telas largas |

Cada personagem espera carregar as ilustrações que cruzam o seu ponto (`src/lib/useSceneryReady.ts`, limite de 6 s) antes de surgir.

Capturas da composição atual: `docs/composicao-390.jpg` e `docs/composicao-1440.jpg`.

## Estrutura

```
art/              motor de pintura (lib.js), cenários (scenery.js), exportação (paint.mjs)
arquivo/          bichos da primeira versão e, em v2-antes-do-cartaz/, a versão anterior; fora do build
public/assets/cocorico/   recortes originais e, em limpos/, as cópias usadas
src/config/       party.ts (dados da festa) e characters.ts (elenco, caminhos e pontos A–M)
src/lib/          contagem, WhatsApp, mapa, música, personagens, catálogo de arte
src/sections/     Hero, Invitation, Countdown, PartyDetails, RSVP, Farewell
src/components/   Art, Character (Slot, Sprite, Group, Scene), ColorName, Reveal, Bunting, GateTransition, Dock
tools/            cutout.ts (é recorte transparente?), clean.ts e prepare-characters.ts (limpeza)
tests/            event, characters, cutout e clean (lógica) e e2e.mjs (navegador)
docs/             direção de arte, estudo e capturas da composição
```

## Ilustrações e música

- Os cenários são ilustrações originais, pintadas por código no Chromium e exportadas em WebP. As únicas imagens de personagens são os recortes fornecidos pela família, em `public/assets/cocorico/`. Não há logotipo oficial: o nome do Davi usa letras coloridas próprias.
- A música é um trecho de 28 s do tema "Cocoricó - Abertura e Encerramento" (arquivo da família), em loop (`public/assets/cocorico/musica/tema.mp3`, gerado por `node tools/cut-music.mjs "<áudio>"`). Só toca por clique e para quando a aba fica oculta. Quando alguém toca num personagem, a música baixa de 0,30 para 0,02 enquanto ele fala e volta em seguida (`src/lib/ducking.ts`, `src/lib/music.ts`); usa Web Audio porque o iPhone ignora o volume do `<audio>`.
- Fontes Chango, Grandstander e Andika (SIL OFL), hospedadas no próprio projeto via Fontsource.

## Verificado em 2026-12-05

- `npm test`: 24 de 24. `npm run build`: sem erros.
- `npm run e2e`: 12 de 12 (abertura, pular, Esc, movimento reduzido, navegação, sem links falsos, música sem autoplay, recortes limpos em todos os pontos e sem marcas de lugar, os três estados da contagem, alvos de toque em 360 px).
- Build: 320, 360, 390, 430, 768, 1024, 1280 e 1440 px sem overflow horizontal, imagem quebrada ou erro de console.
- Toque real em cada um dos 13 pontos mostra o balão certo, sem texto nem botão sobre os rostos, em 320, 360, 390, 430, 768, 844×390, 1024, 1280, 1440 e 1920.
- Com cerca e feno atrasados em 2,5 s: ninguém aparece antes do cenário, com e sem movimento reduzido.
- Carga em 390 px: 36 arquivos, cerca de 2,5 MB na carga inicial; 42 arquivos, cerca de 2,7 MB com a página inteira rolada.

## Não verificado

- Celular físico, Safari/iOS (inclusive o áudio) e Firefox.
- Leitor de tela real.
- Lighthouse e axe-core não foram executados.

## Limitações

- Os recortes são pequenos (106 a 392 px de largura). Em tela de alta densidade eles são ampliados (cerca de 2 vezes no celular, mais em tablet e telas grandes) e perdem nitidez, o que aparece mais agora com a turma grande. O contorno é serrilhado porque o alfa original é binário, e há pequenas falhas do recorte automático (chapéu da galinha, camisa do Júlio).

## Pendências

- Horário, local, endereço e número de WhatsApp.
- Autorização de uso das imagens dos personagens antes de publicar.
- Recortes em resolução maior, se a família conseguir.
- Vaca Mimosa: não há recorte dela.
- `og:image` e URL canônica dependem do domínio de publicação.
- Publicação: não foi feita.
