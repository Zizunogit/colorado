# Inter+ · App navegável

Protótipo funcional do **Inter+**, o app do torcedor do S.C. Internacional, no visual **Família Colorada**. Versão **v1.5 de teste** (02/12/2026). Serve pra testar a navegação antes do app nativo, que só começa quando a interface estiver aprovada.

- **No Claude:** [Inter+](https://claude.ai/artifact/WcHLL6qh2kTBPPJoDzA5fV), artifact privado do time
- **Neste repositório:** `index.html`, que é o app inteiro num arquivo só, mais `img/`, os ícones e o `manifest.webmanifest`

> Circulação interna. Os jogos aparecem contra o **Corinthians** (demonstração pra diretoria) com o escudo enviado pelo Mestre (`img/sccp.png`). O adversário oficial do protótipo é o **Minuano FC**, fictício: dá pra trocar em **Mais → Revisão do protótipo → Dados → Adversário dos jogos**.

## Como abrir

```bash
python3 -m http.server 8080
```

Abre **http://localhost:8080**. No celular, usa o endereço da tua rede (ex.: `http://192.168.0.10:8080`) e **Adicionar à tela de início** pra instalar como app. Abrir o `index.html` com dois cliques não funciona: precisa de um servidor (local, GitHub Pages, Netlify ou Vercel).

## Como funciona

| | |
|---|---|
| **Entrar** | Qualquer CPF e senha funcionam, até em branco |
| **Integrações** | Todas simuladas: pagamento, Pix (cai sozinho em uns segundos), ingresso, catraca, pedidos, Inter TV, sócio, loja. Cupom de teste `COLORADO10` |
| **Dados** | Ficam salvos no navegador (`localStorage`, chave `interplus.app.v1`). Senha nunca é salva |
| **Revisão** | Botão discreto dentro de **Mais**: abre qualquer tela, segue um fluxo, troca o adversário, recomeça os dados de exemplo e sai da conta |
| **Movimento** | Transições de tela e animações com Web Animations, desligadas com "reduzir movimento" |
| **Saídas** | Toda tela tem voltar, ×, menu de baixo ou uma ação que leva adiante (conferido por `fonte/testes/saidas.js`) |

### Dados de exemplo

- **Carteira e sócio:** saldo R$ 80,00 e 1.250 pontos; mensalidades de outubro e novembro (R$ 79,90 cada) e a Escolinha do Pedro (R$ 160).
- **Ingressos:** 3 ingressos do próximo jogo.
- **Sacola:** 3 camisas (R$ 987).
- **Setores:** Inferior Norte R$ 60, Superior Sul R$ 40, Cadeira R$ 120. Meia-entrada pros dependentes.

## O que dá pra fazer (v1.5)

- **Entrada:** criar conta (nome, CPF, nascimento, cidade, **gênero**, contato e senha, privacidade, interesses), entrar e recuperar senha.
- **Ingressos:** comprar pra família (setor, quem vai, Pix, cartão ou saldo). Em Meus ingressos, carrossel com QR e brilho máximo (QR em tela cheia), transferir e revender.
- **Dia de jogo:** check-in, **Modo Jogo** (liga e desliga de verdade), guia do jogo, estacionamento e vaga, pedido no bar com senha e etapas que andam sozinhas, limite do filho.
- **Carteira:** adicionar saldo com Pix, pagar contas em lote, movimentações.
- **Sócio:** planos, carteirinha, mensalidades, eleições.
- **Loja:** todo produto abre a página detalhada (tamanho, nome e número + R$ 40). Sacola com cupom, pedido e retirada no Beira-Rio.
- **Pontos:** missões, prêmios e troca, quiz, leilões, bolão, prefeito colorado, indique, parceiros.
- **Conteúdo:** Inter TV com o vídeo no lugar do ao vivo e "Voltar pro ao vivo" (celular deitado = tela cheia), rádio, notícias, Gurias e elenco, papéis de parede.
- **Perfil:** memórias no jeito de rede social (grade 4:5, foto inteira ao abrir), nova memória com foto do aparelho.
- **Clube:** benefícios, tour, atendimento, ouvidoria, Colorada Segura (pedir ajuda, relatar, volta segura).
- **Operação:** portão, bar, central de segurança, painel do clube.

## Estrutura do código

```
index.html             app completo (gerado; não editar à mão)
fonte/src/root.css     cores e variáveis
fonte/src/screens.css  CSS das telas (rascunho .wfz e tela pronta .hfz)
fonte/src/common.js    peças visuais, telas HF.<id>, SCREENS, MODS, FLOWS, LINKS
fonte/src/app.css      casca do app
fonte/src/app.js       navegação, transições, dados salvos, integrações simuladas, revisão
fonte/src/flows*.js    comportamento de cada tela: ctl('ID', fn)
fonte/build.py         junta fonte/src em index.html (python3 fonte/build.py; precisa de Pillow)
fonte/testes/          testes com Playwright
```

- **As rodadas da Mesa** mexem só em `common.js` e `screens.css`.
- **O comportamento** fica em `app.js` e `flows*.js`.
- **Tela em rascunho:** quem está em `SCREENS` sem `HF.<id>` não abre no app. A tela aparece apagada na Revisão (ver [MAPA.md](MAPA.md), Onda 5).

## Testes

Com o servidor na porta 8080 e `npm i playwright`:

```bash
node fonte/testes/qa2.js      # abre todas as telas e procura erros
node fonte/testes/e2e2b.js    # 18 fluxos de ponta a ponta
node fonte/testes/saidas.js   # nenhuma tela pode deixar o torcedor sem saída
```

Resultado da v1.5:

- **qa2:** 99 telas sem erro.
- **e2e2b:** 18 de 18.
- **saidas:** "SEM SAÍDA: nenhuma".

## Versões

| Versão | Data | O que mudou |
|---|---|---|
| v1.5 | 02/12 | Gênero no cadastro, Modo Jogo funcionando, saída em toda tela, Onda 5 em rascunho |
| v1.4.1 | 02/12 | Escudo do Corinthians enviado pelo Mestre |
| v1.4 | 02/12 | Rodada 8: trocar de vista e filtrar sempre em chips |
| v1.3 | 02/12 | Demonstração com todos os jogos contra o Corinthians |
| v1.2 | 02/12 | Produto sempre na página detalhada; sem fade em lugar nenhum |
| v1.1 | 02/12 | Carrosséis de verdade, Inter TV com tela cheia, QR em tela cheia |
| v1 de teste | 02/12 | 100% navegável, com transições e animações |
| v10 / v10.1 | 02/12 | Primeira versão navegável; máscaras nos campos; tela Contato e senha |

## Regras do projeto

- Textos do app em gaúcho, com **"tu"** e "pra", curtos.
- Sem preto e sem azul (o mais escuro é `#4D0F1A`). Contraste ≥ 4,5:1, toque ≥ 44 pt.
- Escudo do Inter sem alteração, sempre com a borda branca. O escudo do Corinthians nunca é desenhado ou refeito: só o arquivo enviado.
- Toda mudança de tela passa pela [Mesa de Decisões](MESA.md) antes de entrar no código.

## Times

- **Nosso time** (Design, UX, UI, UX Writer, Dev, Motion): planejamento e telas.
- **Outra equipe:** integrações (API, pagamentos, catraca, sócio, loja). Não mexemos em contratos de API nem em regra de negócio.
