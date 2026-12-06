# Direção de arte: "Da porteira à festa"

## Conceito
O convite abre como o cartaz de um programa infantil (raios de sol, turma debruçada na cerca, placa pendurada) e as portas levam para dentro do paiol, onde estão o convite e a festa.

| Cena | Lugar | Elemento que carrega a informação |
|---|---|---|
| 1 Chegada | cartaz: raios, morros, cerca de tábuas | placa pendurada com o nome em letras coloridas |
| 2 Convite | paiol: ripas com frestas de luz, arreios, palha | placa com o nome, faixa da data e página de papel |
| 3 Contagem | milharal | quatro placas fincadas |
| 4 Detalhes | parede do paiol | folha de calendário, relógio, placa de rumo, envelope |
| 5 Presença | cerca com os raios do cartaz | caixa de correio |
| 6 Encerramento | paiol à noite | turma em volta do bolo, bandeirinhas |

## Ajuste de 2026-12-05: mais Cocoricó
Retorno do usuário: "está bom, mas não com cara de Cocoricó o bastante". Das opções apresentadas (cartaz, paiol, as duas) ele escolheu **as duas**. O que mudou em relação à versão anterior (em `arquivo/v2-antes-do-cartaz/`): fundo de raios no lugar do céu claro, turma grande e junta, cores saturadas, nome em letras coloridas de contorno branco e paiol de madeira no lugar da parede vermelha.

## Alternativas consideradas
- **Páginas de livro que viram (flipbook):** forte identidade de livro, mas atrapalha o scroll no celular e esconde informação atrás de gestos. Descartada.
- **Mapa da fazenda com pontos clicáveis:** exploratório, mas o convidado precisa caçar data e local. Descartada.
- **Caminhada contínua ao longo de um dia (escolhida):** rolagem nativa, cada cena tem um lugar próprio e a luz muda, o que dá ritmo.

## Paleta
Sol `#ffb21e` / `#ffe14d`, madeira do paiol `#7d4720` / `#c9843c`, palha `#d9a13e`, letras do nome `#1b72c4` `#2c8a2f` `#d62f22` `#d96f00`, celeiro `#b63d2c` / `#85291f`, papel `#fbefd2`, tinta `#34210f`. Céu `#8fcdea` e folhagem `#3f7a37` ficam nas cenas ao ar livre.

## Tipografia (Google Fonts, hospedadas no projeto)
- **Chango:** título pintado na placa.
- **Grandstander:** títulos de cena, destaques e botões.
- **Andika:** informações. Foi desenhada para leitura de crianças e é muito legível.

## Ilustração
Pintada em `art/paint.mjs` (canvas no Chromium): base chapada, pinceladas de guache recortadas na forma, traço de lápis irregular e grão. Exportada em WebP. Os bichos originais da primeira versão estão em `arquivo/`, fora do build.

## Referências
- [F] O link do Pinterest fornecido abre a página inicial deslogada; os pins relacionados não ficam acessíveis sem login.
- [F] Cocoricó: série da TV Cultura ambientada na fazenda, com o paiol como ponto de encontro. Fontes: Wikipédia (EN) e TVpédia.
- [F] Nas imagens oficiais enviadas pelo usuário: fundo de raios laranja e amarelo, cerca de tábuas, placa pendurada com letras coloridas; parede de ripas do paiol com arreios; turma grande e junta.
- [R] O cenário evoca esses elementos em pintura própria, sem copiar arte nem logotipo; os personagens entram como arquivos externos da família.

## Personagens
Seis recortes fornecidos pela família em 13 pontos (A–M): a turma inteira na chegada, dois no convite, cinco na festa. Ninguém aparece duas vezes na mesma cena. Regra de composição: todo recorte tem a base escondida por cerca, feno ou placa, e olhos e boca ficam acima do obstáculo, livres de texto e botão. Entrada por deslocamento e giro, balanço leve, resposta ao toque; nenhuma parte do corpo é animada isolada. Resultado em `composicao-390.jpg` e `composicao-1440.jpg`.

## Motion
Um momento autoral: a porteira abre e a câmera avança. O resto é ambiente lento (placa balançando, vento no capim, flores) e entradas discretas. Tudo desliga com `prefers-reduced-motion`.
