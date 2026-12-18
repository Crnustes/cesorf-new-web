"""Convierte los copys .docx del cliente a Markdown sin tocar el texto (solo biblioteca estándar).
Uso: python scripts/docx-a-md.py content/copy/originales/x.docx content/copy/x.md
Al final compara el texto del Word con el del .md: si falta o sobra algo, sale con error."""
import re, sys, zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
src, dst = sys.argv[1:3]
z = zipfile.ZipFile(src)
body = ET.fromstring(z.read('word/document.xml')).find(W + 'body')
rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('word/_rels/document.xml.rels'))}
names = {}
for s in ET.fromstring(z.read('word/styles.xml')).iter(W + 'style'):
    names[s.get(W + 'styleId')] = s.find(W + 'name').get(W + 'val').lower()
extras = [n for n in z.namelist() if re.search(r'(comments|footnotes|endnotes)\.xml$', n)]
tracked = [t for t in ('ins', 'del') if body.find('.//' + W + t) is not None]
plain = []

def on(rpr, tag):
    e = rpr.find(W + tag) if rpr is not None else None
    return e is not None and e.get(W + 'val') not in ('0', 'false')

def inline(node):
    """Lista de (texto, negrita, cursiva, url)"""
    out = []
    for c in node:
        if c.tag == W + 'r':
            t = ''.join(x.text or '' if x.tag == W + 't' else ' ' if x.tag in (W + 'tab', W + 'br') else '' for x in c)
            rpr = c.find(W + 'rPr')
            if t: out.append((t, on(rpr, 'b'), on(rpr, 'i'), None))
        elif c.tag == W + 'hyperlink':
            url = rels.get(c.get(R + 'id')) or '#' + (c.get(W + 'anchor') or '')
            out += [(t, b, i, url) for t, b, i, _ in inline(c)]
        elif c.tag in (W + 'ins', W + 'smartTag', W + 'sdt', W + 'sdtContent'):
            out += inline(c)
    return out

def para(p, heading=False):
    merged = []
    for t, b, i, u in inline(p):
        if heading: b = False
        if merged and merged[-1][1:] == (b, i, u): merged[-1] = (merged[-1][0] + t, b, i, u)
        else: merged.append((t, b, i, u))
    plain.append(''.join(m[0] for m in merged))
    s = ''
    for t, b, i, u in merged:
        core = t.strip()
        if not core: s += t; continue
        a, z_ = t[:len(t) - len(t.lstrip())], t[len(t.rstrip()):]
        if i: core = f'*{core}*'
        if b: core = f'**{core}**'
        if u: core = f'[{core}]({u})'
        s += a + core + z_
    return s.strip()

def blocks(parent):
    for c in parent:
        if c.tag == W + 'sdt': yield from blocks(c.find(W + 'sdtContent'))
        else: yield c

out = []
for el in blocks(body):
    if el.tag == W + 'p':
        ppr = el.find(W + 'pPr')
        st = ppr.find(W + 'pStyle') if ppr is not None else None
        name = names.get(st.get(W + 'val'), '') if st is not None else ''
        h = re.match(r'heading (\d)', name)
        s = para(el, bool(h) or name == 'title')
        if not s: continue
        if h: s = '#' * int(h[1]) + ' ' + s
        elif name == 'title': s = '# ' + s
        elif 'list' in name or (ppr is not None and ppr.find(W + 'numPr') is not None): s = '- ' + s
        out.append(s)
    elif el.tag == W + 'tbl':
        rows = [[' '.join(filter(None, (para(p) for p in tc.iter(W + 'p')))).replace('|', '\\|') for tc in tr.findall(W + 'tc')] for tr in el.findall(W + 'tr')]
        lines = ['| ' + ' | '.join(r) + ' |' for r in rows]
        lines.insert(1, '| ' + ' | '.join(['---'] * len(rows[0])) + ' |')
        out.append('\n'.join(lines))
md = '\n\n'.join(out) + '\n'
open(dst, 'w', encoding='utf-8', newline='\n').write(md)

# Comprobación independiente: todo w:t del documento frente al .md sin marcas
squash = lambda s: re.sub(r'\s+', '', s)
word = squash(''.join(t.text or '' for t in body.iter(W + 't')))
unlink = lambda s: re.sub(r'\]\([^)]*\)', ']', s)
back = unlink(md)
back = re.sub(r'(?m)^\| (---( \| )?)+ \|$|^#+ |^- ', '', back)
strip = lambda s: re.sub(r'[\[\]*|\\]', '', squash(s))
ok = strip(unlink(word)) == strip(back)
print(('OK  ' if ok else 'DIFERENTE  ') + dst, len(word), 'caracteres', '| notas/comentarios:', extras, '| cambios:', tracked)
sys.exit(0 if ok else 1)
