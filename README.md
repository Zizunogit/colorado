# Colorado · Inter+ protótipo navegável v1.5

Protótipo funcional do app **Inter+** (S.C. Internacional), no visual **Família Colorada**. Serve pra navegar e testar os fluxos antes do app nativo. Tudo que depende de integração (pagamento, catraca, Inter TV, sócio, loja) é **simulado**.

## Documentos

- [APP.md](APP.md): o app navegável (como funciona, o que dá pra fazer, código, testes, versões)
- [MESA.md](MESA.md): a Mesa de Decisões (como o squad propõe e o Mestre vota, rodadas, regras aprovadas)
- [MAPA.md](MAPA.md): o Mapa de wireframes (ondas, módulos, fluxos e as 27 telas que faltam)

## Como abrir

O app precisa rodar num servidor local (abrir o `index.html` direto com dois cliques não carrega tudo).

```bash
cd Colorado
python3 -m http.server 8080
```

Depois abre **http://localhost:8080** no navegador. No celular, abre o mesmo endereço pela rede (ex.: `http://192.168.0.10:8080`) e usa **"Adicionar à tela de início"** pra instalar como app.

Qualquer hospedagem estática também serve (GitHub Pages, Netlify, Vercel): é só publicar a pasta como está.

## O que saber antes de testar

- **Entrar:** qualquer CPF e senha funcionam, até em branco.
- **Dados:** ficam salvos no próprio navegador (localStorage). Pra começar do zero, usa **Mais → Revisão do protótipo → Dados → Recomeçar com os dados de exemplo**.
- **Revisão do protótipo:** botão discreto dentro de **Mais**. Abre qualquer tela, segue um fluxo inteiro e mostra o estado salvo.
- **Adversário:** todos os jogos são contra o **Corinthians**, com o escudo em `img/sccp.png` (demonstração pra diretoria). Pra voltar ao adversário oficial do protótipo, o **Minuano FC** (fictício), usa **Mais → Revisão do protótipo → Dados → Adversário dos jogos**.
- **Telas em rascunho (Onda 5):** aparecem apagadas na revisão. Existem no Mapa de wireframes, mas ainda não têm layout.

## Estrutura

```
index.html             app completo (HTML, CSS e JS num arquivo só)
manifest.webmanifest   instalação como app (PWA)
icon-*.png             ícones
img/                   fotos e escudos
fonte/src/             código-fonte separado por parte
fonte/build.py         junta fonte/src em index.html  (python3 fonte/build.py, precisa de Pillow)
fonte/testes/          testes de navegação com Playwright
```

### Partes do código (`fonte/src`)

| Arquivo | O que tem |
|---|---|
| `root.css`, `app.css`, `screens.css` | cores, casca do app e CSS de cada tela |
| `common.js` | peças visuais, telas (`HF.<id>`), lista de telas (`SCREENS`) e fluxos (`FLOWS`) |
| `app.js` | navegação e transições, dados salvos, integrações simuladas, revisão |
| `flows*.js` | comportamento de cada fluxo (carteira, ingresso, loja, bar, memórias, Modo Jogo, saídas…) |

## Testes

Com o servidor na porta 8080 e o Playwright instalado (`npm i playwright`):

```bash
node fonte/testes/qa2.js      # abre todas as telas e procura erros
node fonte/testes/e2e2b.js    # 18 fluxos de ponta a ponta
node fonte/testes/saidas.js   # confere se nenhuma tela deixa o torcedor sem saída
```

## Regras do projeto

- Textos do app em gaúcho, com **"tu"**.
- Nada de preto ou azul. Toque mínimo de 44 pt. Respeita "reduzir movimento".
- Mudanças de tela passam pela **Mesa de Decisões** do squad (Design, UX, UI, UX Writer, Dev, Motion) antes de entrar no código.

---

Protótipo interno de design, de circulação interna · dezembro de 2026. As marcas e imagens do S.C. Internacional pertencem ao clube; o nome e o escudo do Corinthians pertencem ao Sport Club Corinthians Paulista e aparecem só nesta demonstração interna.
