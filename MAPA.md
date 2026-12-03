# Inter+ · Mapa de wireframes

Todas as telas do app, lado a lado: **rascunho** (wireframe) × **tela pronta** (layout da Família Colorada).

- **No Claude:** [Inter+ · Mapa de wireframes](https://claude.ai/artifact/1V19TXTmA1cwHQUGXiaJPV), artifact privado do time
- **No código:** a lista de telas é a `SCREENS` em `fonte/src/common.js`. O Mapa e o app usam o mesmo arquivo

**126 telas no mapa:** 99 com layout aplicado e 27 em rascunho (Onda 5).

## Como ler

- **Ver:** Wireframe, Layout ou Lado a lado. Filtros por **Onda** e por **Módulo**.
- **Selos:**
  - **Família Colorada:** desenhada nas 19 telas originais.
  - **Melhorada:** existe no protótipo fechado e muda.
  - **Nova:** não existe no fechado.
  - **Rodada N:** mudou na rodada.
  - **Layout:** já tem layout aplicado.
- **Marcas:**
  - **N:** recurso de celular simulado.
  - **I:** depende da integração.
  - **L:** regra legal.
  - **S:** segurança.
- Cada tela mostra o código (ex.: `J08`), o nome, a rota do app atual (ex.: `/ingressos/:id`), a onda e uma descrição.

## Menu do app

| Início | Jogos | Loja | Inter TV | Mais |
|---|---|---|---|---|
| Avatar, carteira e busca | Calendário e ingressos | Loja e pedidos | Vídeos, rádio e notícias | Todos os serviços |

## Ondas

| Onda | Foco | Telas | Situação |
|---|---|---|---|
| 0 · Fundação | Entrada e conta, Início, Mais, busca, carteira, privacidade, estados, operação | 22 | Layout aplicado |
| 1 · Entrar no estádio | Compra do ingresso, meus ingressos e portão, dia de jogo, sócio, família, Colorada Segura | 30 | Layout aplicado |
| 2 · Receita no dia de jogo | Loja, sacola e pedidos, bares e pedido com senha, atendente, estacionamento | 11 | Layout aplicado |
| 3 · Novas receitas | Pontos e missões, prêmios, bolão, leilões, prefeito, indique, parceiros, escolinha, tour | 14 | Layout aplicado |
| 4 · Engajamento | Inter TV, notícias, atendimento, Gurias, clube e eleições, perfil e comunidade, Modo Jogo | 22 | Layout aplicado |
| **5 · Telas que faltam** | Funções que hoje são só janelinha, aviso ou link errado | **27** | **Rascunho** |

## Módulos

Entrada e conta · Início e navegação · Jogos e ingressos · Dia de jogo · Sócio · Família Colorada · Carteira e pagamentos · Loja · Pontos, prêmios e novas receitas · Conteúdo e Inter TV · Perfil e comunidade · Clube e atendimento · Colorada Segura · Estados do app · Operação do clube

## Fluxos principais

| Fluxo | Telas |
|---|---|
| Criar conta | E01 → E03 → E07 → E04 → E05 |
| Comprar ingresso pra família | I01 → J01 → J02 → J03 → J05 → J06 |
| Entrar no estádio | I02 → I06 → J08 → O01 → O02 → D02 → D03 |
| Pedir no bar com limite do filho | D03 → D06 → D07 → F04 → D08 |
| Virar sócio | S02 → S03 → S04 |
| Pagar mensalidade atrasada | S01 → S05 → C03 |
| Ponto vira prêmio | P01 → P03 → P04 |
| Loja com retirada no estádio | L01 → L02 → L03 → L04 |
| Pedir ajuda no estádio | G01 → G02 → O04 |

## Onda 5 · telas que faltam

Pedido do Mestre em 02/12. Estão no Mapa só com wireframe e vão pra [Mesa](MESA.md) em rodadas. No app, aparecem apagadas na Revisão e não abrem até ganharem layout.

| Código | Tela | Hoje no app |
|---|---|---|
| E08 | Nova senha | Depois do código, só avisa "entra com a senha nova" |
| U08 | Editar perfil | Avisa que não dá pra editar |
| U09 | Meus dados (com gênero) | Janelinha em Dados e privacidade |
| U10 | Senha e biometria | Não existe |
| U11 | Consentimentos e veículos | Espalhado em Dados e privacidade |
| L06 | Pagamento da loja | A sacola paga direto no Pix |
| L07 | Acompanhar entrega | Aviso |
| C04 | Comprovante | Janelinha |
| C05 | Cartões e Pix | A engrenagem da carteira leva pra Dados e privacidade |
| S09 | Histórico do sócio | Janelinha |
| S10 | Chapa das eleições | Janelinha |
| F07 | Pessoa da família | Janelinha |
| F08 | Escolinha · frequência, avaliação e fotos | Cada aba abre uma janelinha |
| U06 | Perfil de outro torcedor | Janelinha |
| U07 | Memória de outro torcedor | Abre só a foto |
| I07 | Ajustes de notificação | A engrenagem leva pra Dados e privacidade |
| I08 | Resultados da busca | A busca só acha telas do app |
| P13 | Quiz do Inter | Janelinha |
| P14 | Ranking e selos | Cada aba abre uma janelinha |
| P15 | Meus lances | Outros lotes abrem uma janelinha |
| P16 | Palpite do bolão | Janelinha |
| P17 | Prefeito de outra cidade | Só Santa Rosa abre |
| P18 | Oferta do parceiro | Janelinha |
| A06 | Chat do plantão | Janelinha de chat |
| A07 | Meus chamados | Janelinha |
| A08 | Documentos e dúvidas | Cada aba abre uma janelinha |
| O06 | Portão · digitar código | Janelinha |

**Prioridade sugerida:** L06, C04, E08, U09/U10, C05, I07 (dinheiro e conta), depois comunidade e pontos.

## Como atualizar o Mapa

Depois de cada rodada aplicada, o bloco de telas (`common.js`) e o CSS das telas (`screens.css`) são copiados pro Mapa com `map_sync.py`, que o squad mantém no projeto. Os rótulos das ondas ficam na lista `OL` da página do Mapa.
