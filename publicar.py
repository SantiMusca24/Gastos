#!/usr/bin/env python3
"""Prepara una versión: python3 publicar.py 22
Cambia el número donde corresponde, calcula la huella del código para el bloqueo de seguridad (CSP)
y revisa que estén todos los archivos que se guardan para usar sin internet."""
import base64, hashlib, os, re, shutil, subprocess, sys, tempfile

def huella(html):
    codigo = re.search(r'<script>(.*?)</script>', html, re.S).group(1)
    return 'sha256-' + base64.b64encode(hashlib.sha256(codigo.encode()).digest()).decode()

def revisar(html):
    # Si está Node, comprueba que el código no tenga errores de escritura
    if not shutil.which('node'):
        return print('Aviso: sin Node no se revisó el código')
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(re.search(r'<script>(.*?)</script>', html, re.S).group(1))
    try:
        subprocess.run(['node', '--check', f.name], check=True)
    finally:
        os.unlink(f.name)

def sellar(html):
    html, n = re.subn(r"'sha256-[^']*'", lambda m: "'" + huella(html) + "'", html, count=1)
    assert n == 1, 'Falta la huella en la CSP'
    return html

def cambiar(texto, patron, nuevo, donde):
    texto, n = re.subn(patron, nuevo, texto)
    assert n == 1, f'{donde}: esperaba 1 lugar y encontré {n}'
    return texto

if __name__ == '__main__':
    v = sys.argv[1]
    assert v.isdigit()
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    leer = lambda f: open(f, encoding='utf-8', newline='').read()
    def guardar(f, t): open(f, 'w', encoding='utf-8', newline='').write(t)
    revisar(leer('index.html'))
    guardar('index.html', sellar(cambiar(leer('index.html'), r"VERSION='\d+'", f"VERSION='{v}'", 'index.html')))
    sw = cambiar(leer('sw.js'), r"CACHE = 'gastos-\d+'", f"CACHE = 'gastos-{v}'", 'sw.js')
    guardar('sw.js', sw)
    guardar('version.json', '{"version": "' + v + '"}\n')
    for f in re.findall(r"'([\w./-]+\.\w+)'", re.search(r'ARCHIVOS = \[(.*?)\]', sw, re.S).group(1)):
        assert os.path.exists(f), 'Falta ' + f
    print('Versión', v, 'lista')
