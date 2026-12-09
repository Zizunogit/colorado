# Inter+ · App navegável

Protótipo funcional do Inter+, o app do torcedor do S.C. Internacional, no visual Família Colorada. **Versão v1.18 de teste (09/12/2026).** Serve pra testar a navegação antes do app nativo, que só começa quando a interface estiver aprovada.

- **No Claude:** Inter+, artifact privado do time
- **Neste repositório:** `torcedor/index.html` (app do torcedor) e `operacao/index.html` (app de operação), cada um num arquivo só, com as próprias `img/`, ícones e `manifest.webmanifest`; a página `index.html` da raiz leva pros dois

Circulação interna. Os jogos aparecem contra o Corinthians (demonstração) com o escudo enviado (`img/sccp.png`). O adversário oficial do protótipo é o Minuano FC, fictício: dá pra trocar em **Mais → Revisão do protótipo → Dados → Adversário dos jogos**.

## Como abrir

```bash
python3 -m http.server 8080
```

Abre http://localhost:8080 (página inicial) ou direto http://localhost:8080/torcedor/ e http://localhost:8080/operacao/. No celular, usa o endereço da tua rede (ex.: `http://192.168.0.10:8080`) e **Adicionar à tela de início** pra instalar como app. Abrir o `index.html` com dois cliques não funciona: precisa de um servidor (local, GitHub Pages, Netlify ou Vercel).

## Como funciona

| | |
|---|---|
| Entrar | Qualquer CPF e senha funcionam, até em branco |
| Integrações | Todas simuladas: pagamento (uma janela só pra tudo: Pix copia e cola, cartão salvo ou novo com confirmação do banco, saldo), ingresso, catraca, pedidos, Inter TV, sócio, loja. Cupom de teste `COLORADO10` |
| Dados | Ficam salvos no navegador (`localStorage`, chave `interplus.app.v1`). Senha nunca é salva |
| Usuário de exemplo | Edu (Eduardo Costa), Sócio Vermelho, família com Mariana, Pedro, Ana e Carlos |
| Conta nova | Quem cria conta entra em primeiro acesso: nada da conta de exemplo, estados vazios que levam adiante |
| Revisão | Botão discreto no fim do Mais: abre qualquer tela, segue um fluxo, troca o adversário, vê como conta nova, recomeça os dados de exemplo e sai da conta |
| Movimento | Transições e animações com Web Animations, desligadas com "reduzir movimento" |
| Saídas | Toda tela tem voltar, ×, menu de baixo ou uma ação que leva adiante (conferido por `fonte/testes/saidas.js`) |

## O visual (v1.16)

- **Topo:** fundo vermelho com formas arredondadas; um título só em todas as telas (2 linhas, 30 px); fileira de botões redondos brancos de 52 px.
- **Folha branca** com a curva por cima do vermelho; nas telas compridas ela sobe e sobra uma faixa vermelha fina com o nome da tela; o conteúdo some aos poucos sob a faixa, sem corte seco (Rodada 16).
- **Cores claras:** cinza claro (`#F2F2F2`) no lugar do rosa; escolhido em vermelho com letra branca; ✓ verde com branco; botão secundário sem preenchimento com contorno bordô (Rodada 15).
- **Botão principal:** fixo na base, numa faixa vermelha com o botão branco; no meio da folha, vermelho (Rodada 15).
- **Sucesso:** topo vermelho com o ✓ verde num círculo branco de 80 px, igual em todas as telas.
- **Ícones:** Material Symbols Rounded (contorno; cheio só no estado ligado).

## O que dá pra fazer

- **Início (v1.16):** o jogo no vermelho e, rolando, *Pra ti agora* (mensalidade atrasada, palpite, sacola, leilão — cada um com o prazo), pontos e atalhos, fileiras de Ganha pontos, Na Loja e Pra ver e ouvir, e Teu clube. No dia de jogo, o Início vira o ingresso com QR, vaga e bar.
- **Entrada:** criar conta (nome, CPF, nascimento, gênero numa lista, contato e senha, privacidade, interesses), entrar, recuperar senha e nova senha.
- **Ingressos:** comprar pra família (setor, quem vai, escolher os lugares no mapa de cadeiras, pagar). Carteira de ingressos com troca de cartão ao arrastar, QR com brilho máximo, transferir e revender.
- **Dia de jogo:** check-in, Modo Jogo, guia do jogo, estacionamento e vaga, pedido no bar com senha, limite do filho, digitar código no portão.
- **Carteira:** saldo com Pix, pagar contas, cartões e Pix, comprovante.
- **Sócio:** planos, carteirinha, mensalidades, histórico, eleições com as chapas.
- **Loja:** produto detalhado (tamanho, nome e número), sacola, pagamento da loja, pedido e acompanhar entrega.
- **Pontos:** missões, prêmios, quiz, ranking e selos, leilões e meus lances, bolão e palpite, prefeito colorado (outras cidades), indique, parceiros e ofertas.
- **Conteúdo:** Inter TV e rádio ao vivo, notícias, Gurias, elenco, papéis de parede.
- **Perfil e comunidade:** memórias no jeito de rede social, editar perfil, perfil e memória de outro torcedor, meus dados, senha e biometria, consentimentos e veículos, ajustes de notificação.
- **Família:** pessoas da família com carteirinha, escolinha com frequência, avaliação e fotos.
- **Clube:** benefícios, tour, atendimento, chat do plantão, meus chamados, documentos e dúvidas, ouvidoria, Colorada Segura.
- **Operação:** portão, bar, central de segurança, painel do clube.

## Estrutura do código

| | |
|---|---|
| `torcedor/index.html` | app do torcedor completo (gerado; não editar à mão) |
| `operacao/index.html` | app de operação completo (gerado; não editar à mão) |
| `fonte/src/root.css` | cores e variáveis |
| `fonte/src/screens.css` | CSS das telas (rascunho `.wfz` e tela pronta `.hfz`) |
| `fonte/src/common.js` | peças visuais, telas `HF.<id>`, `SCREENS`, `MODS`, `FLOWS`, `LINKS` |
| `fonte/src/app.css` | casca do app |
| `fonte/src/app.js` | navegação, transições, rolagem com a faixa fina, dados salvos, integrações simuladas, revisão |
| `fonte/src/flows*.js` | comportamento de cada tela: `ctl('ID', fn)`; o `flows4.js` começa com o pagamento único `AP.pagar` |
| `fonte/src/novo.js` | conta nova / primeiro acesso |
| `fonte/src/r13.css`, `r13.js` | as 19 telas da Onda 5 (Rodada 13) e os blocos das Rodadas 14 a 16; `window.R13L` soma caminhos no `LINKS` |
| `fonte/build.py` | junta `fonte/src` em `torcedor/index.html` (`python3 fonte/build.py`) |
| `fonte/build_op.py` | junta `fonte/src` em `operacao/index.html` (`python3 fonte/build_op.py`) |
| `fonte/testes/` | testes com Playwright |

## Testes

Com o servidor na porta 8080 e `npm i playwright`, na raiz do repositório:

```bash
node fonte/testes/qa2.js 390 844 /tmp/qa   # abre todas as telas e procura erros
node fonte/testes/saidas.js                # nenhuma tela pode deixar o torcedor sem saída
node fonte/testes/e2e_r13.js 8080 8080     # fluxos das telas da Onda 5 (o 2º número testa também a Operação)
node fonte/testes/e2e_pag.js               # pagamento único (sobe o próprio servidor na 8090)
node fonte/testes/base_cta.js              # botão principal no mesmo lugar em 11 fluxos × 4 tamanhos
node fonte/testes/base_menu.js             # nada por baixo do menu ou da faixa do botão (4 tamanhos)
node fonte/testes/telas_j06.js             # carteira de ingressos: troca de cartão
node fonte/testes/j08_toque.js             # ingresso aberto: arrastar com o dedo e tocar no QR
```

Resultado da v1.16: qa2 sem erro nas 132 telas (390 × 844 e 360 × 640); saidas sem tela sem saída (4 telas sem voltar nem menu de propósito: E01, E05, N03 e O02); base_menu 264 de 264; e2e_pag 52 de 52; base_cta 44 de 44; telas_j06 20 de 20.

## Versões

| Versão | Data | O que mudou |
|---|---|---|
| v1.16.1 | 07/12 | Ingresso aberto (J08): arrastar com o dedo volta a trocar o ingresso (também na lista de ingressos e no brilho máximo); tocar no QR liga o brilho máximo |
| v1.16.2 | 07/12 | Nova foto do Edu: agora caracterizado como torcedor (camisa I 2026, polegar pra cima, em frente ao estádio), em todas as telas onde ele aparece |
| v1.17 | 09/12 | Títulos de 30 px em todas as telas (eram 36); no Início e nas telas principais o título fica no meio da altura dos botões redondos e para 16 px antes deles (nome comprido ganha reticências); 24 px entre o título e o bloco de baixo. No celular e no tablet, a barra de hora e bateria simulada saiu e a tela sobe esse espaço (20 px até os botões do topo) |
| v1.18 | 09/12 | A operação do clube virou o app separado **Inter+ Operação** (`operacao/`): abertura (O07) e login (O08) iguais aos do torcedor, no vinho; escolha do posto (O09: portão, bar e loja, central de segurança, painel do clube); painel do clube no celular (O10). O app do torcedor perdeu as telas O01–O06 e os dois guardam os dados separados |
| v1.16 | 07/12 | Rodada 16: Início que rola (versão C) e o conteúdo some aos poucos sob o topo ao rolar (versão B) |
| v1.15.1 | 04/12 | Um título só em todas as telas; ✓ de sucesso em círculo branco |
| v1.15 | 04/12 | Rodada 15: rosa vira cinza claro, secundário com contorno, escolhido vermelho, faixa vermelha com o botão principal branco |
| v1.14.1 | 04/12 | Mais sem a foto; "Meu perfil" em Tua conta |
| v1.14 | 04/12 | Sucesso no vermelho, títulos menores, foto à esquerda do nome, botão sempre na base, I02 revisada, carteira de ingressos com troca de cartão |
| v1.13 | 04/12 | Rodada 14: entregue e retirado da loja |
| v1.12 | 04/12 | Rodada 13: as 19 telas que faltavam (Onda 5) |
| v1.11 | 03/12 | Topo único, pagamento único com cartão (C06–C08), camisa EDU 10 |
| v1.10 | 03/12 | Rodada 12: escolher os lugares no mapa de cadeiras; tablet |
| v1.9 | 03/12 | Edu como usuário de exemplo; conta nova em primeiro acesso |
| v1.8 | 03/12 | Ícones Material Symbols em todo o app; favoritos |
| v1.7 / v1.7.1 | 03/12 | Rodadas 10 e 11: dinheiro e conta; botão principal na base |
| v1.6 | 03/12 | Rodada 9: rádio com foto |
| v1.5 | 02/12 | Gênero no cadastro, Modo Jogo funcionando, saída em toda tela, Onda 5 em rascunho |
| v1.4.1 | 02/12 | Escudo do Corinthians enviado |
| v1.4 | 02/12 | Rodada 8: trocar de vista e filtrar sempre em chips |
| v1.3 | 02/12 | Demonstração com todos os jogos contra o Corinthians |
| v1.2 | 02/12 | Produto sempre na página detalhada |
| v1.1 | 02/12 | Carrosséis de verdade, Inter TV com tela cheia, QR em tela cheia |
| v1 de teste | 02/12 | 100% navegável, com transições e animações |

## Regras do projeto

- Textos do app em gaúcho, com "tu" e "pra", curtos.
- Sem preto e sem azul (o mais escuro é `#4D0F1A`). Contraste ≥ 4,5:1, toque ≥ 44 pt.
- Escudo do Inter sem alteração, sempre com a borda branca. O escudo do Corinthians nunca é desenhado ou refeito: só o arquivo enviado.
- Toda mudança de tela passa pela Mesa de Decisões antes de entrar no código.

## Times

- **Nosso time** (Design, UX, UI, UX Writer, Dev, Motion): planejamento e telas.
- **Outra equipe:** integrações (API, pagamentos, catraca, sócio, loja). Não mexemos em contratos de API nem em regra de negócio.

## Inter+ Operação (app separado, v1.18)

- **Por quê:** segurança e prática de mercado. O código e os dados de operação (validação de ingresso, dados de outros torcedores) não vão para o celular de todo torcedor; o app de operação roda em aparelhos do clube, com conta de funcionário separada da conta pessoal.
- **Mesmo código, dois apps:** `fonte/build.py` gera o app do torcedor (`torcedor/index.html`) e `fonte/build_op.py` gera o de operação (`operacao/index.html`, com `window.APP_OP=1`). Cada um só mostra as próprias telas (módulo `ope` = operação) e salva os dados numa chave própria (`interplus.app.v1` e `interplus.operacao.v1`).
- **Fluxo:** O07 abertura → O08 entrar → O09 escolher o posto → O01 Portão (O02 resultado, O06 digitar código), O03 Bar e loja, O04 Central de segurança ou O10 Painel do clube. Voltar dos postos leva pra O09; o ícone de sair no O09 volta pra abertura.
- **Para o app nativo:**
  - Os postos da O09 vão ser **travados pelo login**: o perfil de acesso do funcionário define quais postos aparecem (no protótipo aparecem os quatro). [a confirmar com a equipe de integração]
  - O **painel do clube** é responsivo: no app (O10) e, depois, numa página web só do painel (O05 é a versão de computador), **com o mesmo login**.
  - Quem bloqueia de verdade é o servidor: cada chamada da API confere o papel de quem pede.
- **Pendente na Mesa:** trocar o personagem da capa da abertura (O07), hoje o mesmo casal do app do torcedor.

