# Inter+ · Mapa de wireframes

Todas as telas do app, lado a lado: rascunho (wireframe) × tela pronta (layout da Família Colorada).

- **No Claude:** Inter+ · Mapa de wireframes, artifact privado do time
- **No código:** a lista de telas é a `SCREENS` em `fonte/src/common.js`. O Mapa e o app usam o mesmo arquivo

**132 telas no mapa, todas com layout aplicado** (v1.16). A Onda 5 (as telas que faltavam) ficou pronta na v1.12.

## Como ler

- **Ver:** Wireframe, Layout ou Lado a lado. Filtros por Onda e por Módulo.
- **Selos:**
  - **Família Colorada:** desenhada nas 19 telas originais.
  - **Melhorada:** existe no protótipo fechado e muda.
  - **Nova:** não existe no fechado.
  - **Layout:** já tem layout aplicado.
- **Marcas:**
  - **N:** recurso de celular simulado.
  - **I:** depende da integração.
  - **L:** regra legal.
  - **S:** segurança.

Cada tela mostra o código (ex.: J08), o nome, a rota do app atual (ex.: `/ingressos/:id`), a onda e uma descrição. O Mapa não mostra referências a rodadas de aprovação: o histórico fica na Mesa.

## Menu do app

| Início | Jogos | Loja | Inter TV | Mais |
|---|---|---|---|---|
| Jogo, pendências com prazo, pontos e fileiras por assunto; carteira e busca | Calendário e ingressos | Loja e pedidos | Vídeos, rádio e notícias | Todos os serviços, Meu perfil e Sair |

## Ondas

| Onda | Foco | Situação |
|---|---|---|
| 0 · Fundação | Entrada e conta, Início, Mais, busca, carteira, privacidade, estados, operação | Layout aplicado |
| 1 · Entrar no estádio | Compra do ingresso, meus ingressos e portão, dia de jogo, sócio, família, Colorada Segura | Layout aplicado |
| 2 · Receita no dia de jogo | Loja, sacola e pedidos, bares e pedido com senha, atendente, estacionamento | Layout aplicado |
| 3 · Novas receitas | Pontos e missões, prêmios, bolão, leilões, prefeito, indique, parceiros, escolinha, tour | Layout aplicado |
| 4 · Engajamento | Inter TV, notícias, atendimento, Gurias, clube e eleições, perfil e comunidade, Modo Jogo | Layout aplicado |
| 5 · Telas que faltavam | Funções que eram só janelinha, aviso ou link errado (E08, U08–U11, L06, L07, C04–C08, S09, S10, F07, F08, U06, U07, I07, I08, P13–P18, A06–A08, O06, J13) | Layout aplicado (v1.7 a v1.12) |

## Módulos

Entrada e conta · Início e navegação · Jogos e ingressos · Dia de jogo · Sócio · Família Colorada · Carteira e pagamentos · Loja · Pontos, prêmios e novas receitas · Conteúdo e Inter TV · Perfil e comunidade · Clube e atendimento · Colorada Segura · Estados do app · Inter+ Operação (app separado)

## Fluxos principais

| Fluxo | Telas |
|---|---|
| Criar conta | E01 → E03 → E07 → E04 → E05 |
| Comprar ingresso pra família | I01 → J01 → J02 → J03 → J13 → J05 → J06 |
| Pagar com cartão | J05 → C06 → C07 → C08 (erro → X04) |
| Entrar no estádio | I02 → I06 → J08 → D02 → D03 (no portão, o funcionário usa o Inter+ Operação: O01 → O02) |
| Pedir no bar com limite do filho | D03 → D06 → D07 → F04 → D08 |
| Virar sócio | S02 → S03 → S04 |
| Pagar mensalidade atrasada | I01 (Pra ti agora) → S05 → C03 → C04 |
| Ponto vira prêmio | P01 → P03 → P04 |
| Loja com entrega ou retirada | L01 → L02 → L03 → L06 → L04 → L07 |
| Pedir ajuda no estádio | G01 → G02 (a central recebe no Inter+ Operação: O04) |
| Operação: entrar e ler ingresso | O07 → O08 → O09 → O01 → O02 (Inter+ Operação) |
| Operação: bar e segurança | O09 → O03 · O09 → O04 (Inter+ Operação) |
| Operação: painel do clube | O09 → O10 (Inter+ Operação) |

## Como atualizar o Mapa

Depois de cada rodada aplicada, o bloco de telas (`common.js` + `r13.js`) e o CSS das telas (`screens.css` + `r13.css`) são copiados pro Mapa com `map_sync.py`, que o squad mantém no projeto. As cores da raiz ficam no próprio Mapa. Na página do Mapa ficam três ajustes que sobrevivem à cópia: o adversário da demonstração em toda tela, a limpeza das descrições e o fechamento do HTML de cada tela.

## Inter+ Operação (v1.18)

Desde a v1.18 a operação do clube é um app separado, o **Inter+ Operação** (pasta `operacao/`). No Mapa, as telas dele ficam no grupo "Inter+ Operação · app separado": O07 abertura e O08 entrar (iguais às do torcedor, no vinho), O09 escolher o posto (no app nativo, travado pelo login), O01/O02/O06 portão, O03 bar e loja, O04 central de segurança, O10 painel do clube no celular e O05 painel no computador (versão web, depois, com o mesmo login).
