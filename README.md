# Colorado · Inter+ protótipo navegável v1.18

Protótipo funcional do app **Inter+** (S.C. Internacional), no visual **Família Colorada**. Serve pra navegar e testar os fluxos antes do app nativo. Tudo que depende de integração (pagamento, catraca, Inter TV, sócio, loja) é **simulado**.

**Versão v1.18 de teste (09/12/2026):** 132 telas, todas com layout. Novidades da Rodada 16: o Início rola (pendências com prazo, pontos, Loja, Inter TV e notícias, Teu clube) e, ao rolar, o conteúdo some aos poucos sob o topo, sem corte seco. Na v1.16.1, arrastar com o dedo no ingresso aberto volta a trocar de ingresso e tocar no QR liga o brilho máximo. Na v1.16.2, o Edu ganhou foto nova, caracterizado como torcedor. Na v1.17, os títulos passaram a 30 px (no Início e nas telas principais ficam na altura dos botões, sempre 16 px antes deles, com 24 px até o bloco de baixo) e, no celular, a barra de hora e bateria simulada não ocupa mais espaço (o relógio é do próprio aparelho). Na v1.18, a operação do clube virou um **app separado, o Inter+ Operação** ([operacao/](operacao/)): abertura e login no vinho, escolha do posto (portão, bar e loja, central de segurança, painel do clube) e o painel do clube no celular. O app do torcedor não tem mais as telas de operação. Histórico completo em [APP.md](APP.md#versões).

## Documentos

- [APP.md](APP.md): o app navegável (como funciona, o que dá pra fazer, código, testes, versões)
- [MESA.md](MESA.md): a Mesa de Decisões (como o squad propõe e o Mestre vota, rodadas, regras aprovadas)
- [MAPA.md](MAPA.md): o Mapa de wireframes (ondas, módulos, fluxos)

## Como abrir

O app precisa rodar num servidor local (abrir o `index.html` direto com dois cliques não carrega tudo).

```bash
cd colorado
python3 -m http.server 8080
```

Depois abre **http://localhost:8080** no navegador: a página inicial leva pros dois apps (**http://localhost:8080/torcedor/** e **http://localhost:8080/operacao/**). Publicados no GitHub Pages: https://zizunogit.github.io/colorado/torcedor/ e https://zizunogit.github.io/colorado/operacao/. No celular, abre o mesmo endereço pela rede (ex.: `http://192.168.0.10:8080`) e usa **"Adicionar à tela de início"** pra instalar como app.

Qualquer hospedagem estática também serve (GitHub Pages, Netlify, Vercel): é só publicar a pasta como está. Os dois apps guardam os dados em chaves separadas, então dá pra usar os dois no mesmo navegador.

## O que saber antes de testar

- **Entrar:** qualquer CPF e senha funcionam, até em branco.
- **Dados:** ficam salvos no próprio navegador (`localStorage`). Pra começar do zero, usa **Mais → Revisão do protótipo → Dados → Recomeçar com os dados de exemplo**. Pra ver o primeiro acesso, **Ver como conta nova**.
- **Revisão do protótipo:** botão discreto no fim do **Mais**. Abre qualquer tela, segue um fluxo inteiro e mostra o estado salvo.
- **Adversário:** todos os jogos são contra o Corinthians, com o escudo em `torcedor/img/sccp.png` (demonstração interna). Pra voltar ao adversário oficial do protótipo, o Minuano FC (fictício), usa **Mais → Revisão do protótipo → Dados → Adversário dos jogos**.

## Estrutura

Os dois apps ficam no mesmo repositório, em pastas separadas, e saem do mesmo código-fonte.

| | |
|---|---|
| `index.html` | página inicial com os links pros dois apps |
| `torcedor/` | **Inter+**, o app do torcedor: `index.html` (app completo num arquivo só; gerado, não editar à mão), `manifest.webmanifest`, ícones e `img/` |
| `operacao/` | **Inter+ Operação**, o app de quem trabalha no jogo (portão, bar e loja, segurança, painel do clube): mesma organização, no vinho |
| `fonte/src/` | código-fonte separado por parte (o mesmo pros dois apps) |
| `fonte/build.py` | junta `fonte/src` em `torcedor/index.html` (`python3 fonte/build.py`) |
| `fonte/build_op.py` | junta `fonte/src` em `operacao/index.html` com `window.APP_OP=1` (`python3 fonte/build_op.py`) |
| `fonte/testes/` | testes de navegação com Playwright |

### Partes do código (`fonte/src`)

| Arquivo | O que tem |
|---|---|
| `root.css` | cores e variáveis (cinza claro `--rose #F2F2F2`, secundário, ✓) |
| `app.css`, `screens.css` | casca do app e CSS de cada tela |
| `common.js` | peças visuais, telas (`HF.<id>`), lista de telas (`SCREENS`), caminhos (`LINKS`) e fluxos (`FLOWS`) |
| `app.js` | navegação e transições, rolagem com a faixa fina, dados salvos, integrações simuladas, revisão |
| `flows*.js` | comportamento de cada fluxo (carteira, ingresso, loja, bar, memórias, Modo Jogo, pagamento único…) |
| `novo.js` | conta nova (primeiro acesso sem nada da conta de exemplo) |
| `r13.css`, `r13.js` | as telas da Onda 5 (Rodada 13) e os blocos das Rodadas 14 a 16 (Início que rola) |

## Testes

Com o servidor na raiz do repositório na porta 8080 e o Playwright instalado (`npm i playwright`), na raiz do repositório (os testes abrem `torcedor/index.html`; os que sobem o próprio servidor usam a pasta `torcedor/`):

```bash
node fonte/testes/qa2.js 390 844 /tmp/qa   # abre todas as telas e procura erros
node fonte/testes/saidas.js                # nenhuma tela pode deixar o torcedor sem saída
node fonte/testes/e2e_r13.js 8080 8080     # entradas e fluxos das telas da Onda 5 (o 2º número testa também a Operação)
node fonte/testes/e2e_pag.js               # pagamento único (Pix, cartão, saldo, erro) — sobe o próprio servidor
node fonte/testes/base_cta.js              # botão principal sempre no mesmo lugar (4 tamanhos)
node fonte/testes/base_menu.js             # nada fica por baixo do menu nem da faixa do botão (4 tamanhos)
node fonte/testes/telas_j06.js             # carteira de ingressos: troca de cartão ao arrastar
node fonte/testes/j08_toque.js             # ingresso aberto: arrastar com o dedo e tocar no QR
```

O `e2e2b.js` é da v1.5 e espera janelinhas que viraram telas: fica só como histórico.

## Regras do projeto

- Textos do app em gaúcho, com "tu".
- Nada de preto ou azul. Toque mínimo de 44 pt. Respeita "reduzir movimento".
- Um título só em todas as telas (2 linhas, 30 px). Sucesso = topo vermelho com ✓ verde em círculo branco.
- Mudanças de tela passam pela Mesa de Decisões do squad (Design, UX, UI, UX Writer, Dev, Motion) antes de entrar no código.

---

Protótipo interno de design, de circulação interna · dezembro de 2026. As marcas e imagens do S.C. Internacional pertencem ao clube; o nome e o escudo do Corinthians pertencem ao Sport Club Corinthians Paulista e aparecem só nesta demonstração interna.
