import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

p = Path(sys.argv[1])
if p.suffix == '.pdf':
    from pypdf import PdfReader
    pieces = (page.extract_text() or '' for page in PdfReader(p).pages)
elif p.suffix in ('.docx', '.pptx'):
    with zipfile.ZipFile(p) as archive:
        names = ['word/document.xml'] if p.suffix == '.docx' else sorted(
            (n for n in archive.namelist() if __import__('re').fullmatch(r'ppt/slides/slide\d+\.xml', n)),
            key=lambda n: int(n.split('slide')[-1][:-4]))
        pieces = [' '.join(e.text or '' for e in ET.fromstring(archive.read(n)).iter()
                           if e.tag.endswith('}t')) for n in names]
else:
    pieces = [p.read_text('utf-8-sig')]
# Keep headings and text from across the document within the planning budget.
text = ' '.join(' '.join(pieces).split())
if len(text) > 6000:
    text = ' … '.join(text[(len(text)-300)*i//19: (len(text)-300)*i//19+300] for i in range(20))
sys.stdout.buffer.write(text.encode('utf-8'))
