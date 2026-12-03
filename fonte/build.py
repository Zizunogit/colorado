#!/usr/bin/env python3
"""Inter+ · app navegável: junta as partes em dist/index.html (+ img, manifest, ícones).
src/root.css      cores e variáveis (da casca antiga)
src/screens.css   CSS das telas (rascunho .wfz e tela pronta .hfz) — o que as rodadas da Mesa mudam
src/common.js     peças, telas HF.<id>, SCREENS, FLOWS, LINKS — o que as rodadas da Mesa mudam
src/app.css       casca do app
src/app.js        navegação, dados salvos no aparelho, integrações simuladas, revisão
src/flows.js      comportamento de cada fluxo (carteira, ingresso, loja, bar, memórias...)
src/flows2.js     v1 de teste: o resto das telas (tudo que dá pra tocar faz alguma coisa)
Uso: python3 build.py [--test]   (--test gera dist/test.html igual, para abrir local)"""
import os,shutil,json,sys
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__)); S=lambda p:open(os.path.join(R,'src',p),encoding='utf-8').read()
D=os.path.abspath(os.path.join(R,'..'))   # pacote: gera index.html direto na raiz, ao lado de img/
html=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#E30513">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Inter+">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<title>Inter+</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
/*@@root.css*/
{S('root.css')}
/*@@app.css*/
{S('app.css')}
/*@@screens.css*/
{S('screens.css')}
/*@@fim*/
</style>
</head>
<body>
<div id="app"><div id="ph"><main id="vp"></main><div id="mn" class="hfz" hidden></div><div id="ov" class="hfz" hidden></div><div id="toast" role="status"></div><div id="push" role="status"></div><div id="rv"></div></div></div>
<script>/*@@common.js*/
{S('common.js')}
/*@@fim*/</script>
<script>/*@@app.js*/
{S('app.js')}
/*@@fim*/</script>
<script>/*@@flows.js*/
{S('flows.js')}
/*@@fim*/</script>
<script>/*@@flows2.js*/
{S('flows2.js')}
/*@@fim*/</script>
<script>/*@@flows3.js*/
{S('flows3.js')}
/*@@fim*/</script>
<script>/*@@flows4.js*/
{S('flows4.js')}
/*@@fim*/</script>
<script>AP.start()</script>
</body>
</html>
'''
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(html)
# pacote: img/ já fica na raiz, não precisa copiar
man={"name":"Inter+","short_name":"Inter+","lang":"pt-BR","start_url":"./index.html","scope":"./","display":"standalone","orientation":"portrait","background_color":"#E30513","theme_color":"#E30513",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
open(os.path.join(D,'manifest.webmanifest'),'w').write(json.dumps(man,ensure_ascii=False,indent=1))
crest=Image.open(os.path.join(D,'img','escudo.png')).convert('RGBA')
for n in (512,192,180):
    bg=Image.new('RGBA',(n,n),(227,5,19,255)); c=crest.copy(); s=int(n*.62); c.thumbnail((s,s),Image.LANCZOS)
    bg.alpha_composite(c,((n-c.width)//2,(n-c.height)//2)); bg.convert('RGB').save(os.path.join(D,f'icon-{n}.png'),optimize=True)
print('ok',len(html))
