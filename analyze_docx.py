import docx

doc = docx.Document(r'C:\Users\KM\Downloads\Template projektiDB 2026.docx')

for i, p in enumerate(doc.paragraphs[:50]):
    style = p.style.name if p.style else 'None'
    alignment = str(p.alignment) if p.alignment else 'None'
    runs_info = []
    for r in p.runs:
        runs_info.append(f'bold={r.bold}, italic={r.italic}, size={r.font.size}, font={r.font.name}, text={repr(r.text[:80])}')
    print(f'P[{i}] style={style} align={alignment} text={repr(p.text[:120])}')
    for ri in runs_info:
        print(f'  RUN: {ri}')
