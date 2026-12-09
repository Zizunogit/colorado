#!/usr/bin/env python3
"""Inter+ Operação (v1.18): junta fonte/src com window.APP_OP=1 em operacao/index.html (manifest, ícones no vinho e img/ já ficam em operacao/)."""
import os,shutil,json,sys
R=os.path.dirname(os.path.abspath(__file__)); S=lambda p:open(os.path.join(R,'src',p),encoding='utf-8').read()
D=os.path.join(os.path.dirname(R),'operacao')  # pasta do app de operação na raiz do repositório
html=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#992132">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Inter+ Op">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<title>Inter+ Operação</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
/*@@root.css*/
{S('root.css')}
/*@@app.css*/
{S('app.css')}
/*@@screens.css*/
{S('screens.css')}
/*@@r13.css*/
{S('r13.css')}
/*@@fim*/
</style>
</head>
<body>
<div id="app"><div id="ph"><main id="vp"></main><div id="mn" class="hfz" hidden></div><div id="ov" class="hfz" hidden></div><div id="toast" role="status"></div><div id="push" role="status"></div><div id="rv"></div></div></div>
<script>window.APP_OP=1</script>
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
<script>/*@@novo.js*/
{S('novo.js')}
/*@@fim*/</script>
<script>/*@@r13.js*/
{S('r13.js')}
/*@@fim*/</script>
<script>AP.start()</script>
</body>
</html>
'''
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(html)
print('ok',len(html))
