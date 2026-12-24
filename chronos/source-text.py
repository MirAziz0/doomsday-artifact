# Prints a study source as JSON: [{"page": 1, "text": "..."}]. PDFs and slides keep their page numbers.
import json, re, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

def paragraphs(xml):
    out = []
    for p in ET.fromstring(xml).iter():
        if p.tag.endswith('}p'):
            line = ''.join(e.text or '' for e in p.iter() if e.tag.endswith('}t')).strip()
            if line:
                out.append(line)
    return '\n'.join(out)

def chunks(text, size=2500):
    parts, now = [], ''
    for line in re.split(r'\n+', text):
        while len(line) > size:
            cut = line.rfind(' ', 0, size)
            cut = cut if cut > 0 else size
            parts.append((now + '\n' + line[:cut]).strip())
            now, line = '', line[cut:].strip()
        if len(now) + len(line) > size:
            parts.append(now)
            now = ''
        now = (now + '\n' + line).strip()
    return parts + [now]

p = Path(sys.argv[1])
kind = p.suffix.lower()
if kind == '.pdf':
    from pypdf import PdfReader
    pages = [page.extract_text() or '' for page in PdfReader(p).pages]
elif kind == '.pptx':
    with zipfile.ZipFile(p) as z:
        names = sorted((n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)),
                       key=lambda n: int(re.search(r'(\d+)\.xml', n)[1]))
        pages = [paragraphs(z.read(n)) for n in names]
elif kind == '.docx':
    with zipfile.ZipFile(p) as z:
        pages = chunks(paragraphs(z.read('word/document.xml')))
else:
    pages = chunks(p.read_text('utf-8-sig', errors='replace'))
clean = lambda s: re.sub(r'[ \t]+', ' ', s.encode('utf-8', 'ignore').decode()).strip()
out = [{'page': i + 1, 'text': clean(t)} for i, t in enumerate(pages) if clean(t)]
sys.stdout.buffer.write(json.dumps(out, ensure_ascii=False).encode('utf-8'))
