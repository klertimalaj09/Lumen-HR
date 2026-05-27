import docx
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = docx.Document(r'C:\Users\KM\Downloads\Template projektiDB 2026.docx')

def set_run_text(paragraph, text, bold=None, italic=None, size=Pt(12), font_name='Times New Roman'):
    """Clear all runs in a paragraph and set new text."""
    for run in paragraph.runs:
        run.text = ''
    if paragraph.runs:
        r = paragraph.runs[0]
        r.text = text
        if bold is not None:
            r.bold = bold
        if italic is not None:
            r.italic = italic
        if size:
            r.font.size = size
        if font_name:
            r.font.name = font_name
    else:
        r = paragraph.add_run(text)
        if bold is not None:
            r.bold = bold
        if italic is not None:
            r.italic = italic
        if size:
            r.font.size = size
        if font_name:
            r.font.name = font_name

def add_content_after(paragraph, text, bold=None, italic=None, size=Pt(12), font_name='Times New Roman', alignment=None):
    """Add a new paragraph after the given paragraph with specified formatting."""
    from docx.oxml.ns import qn
    new_p = docx.oxml.OxmlElement('w:p')
    paragraph._element.addnext(new_p)
    new_para = docx.text.paragraph.Paragraph(new_p, paragraph._parent)
    r = new_para.add_run(text)
    if bold is not None:
        r.bold = bold
    if italic is not None:
        r.italic = italic
    if size:
        r.font.size = size
    if font_name:
        r.font.name = font_name
    if alignment is not None:
        new_para.alignment = alignment
    return new_para

# ===== COVER PAGE =====
# P[6]: Tema
set_run_text(doc.paragraphs[6], 
    'Tema: Platformë Enterprise për Menaxhimin e Burimeve Njerëzore (HR Management System)')

# P[11]: Punoi:
set_run_text(doc.paragraphs[11], 
    'Punoi: Klerti Malaj, Roan Balla, Stiven Lleshi, Noel Lici, Levi Lico')

# P[17]: Tema e aprovuar nga:
set_run_text(doc.paragraphs[17], 
    'Tema e aprovuar nga: Mirela Murati / Aurora Balla')

# ===== ABSTRAKT =====
# P[21]: Projekti konsiston...
set_run_text(doc.paragraphs[21], 
    'Projekti konsiston në një platformë të avancuar dhe interaktive për menaxhimin e aseteve njerëzore (Human Resources), financave operacionale dhe projekteve të korporatës, e cila mbështetet nga një bazë të dhënash e normalizuar e ndërtuar në PostgreSQL (Supabase). Sistemi ofron module të plota për Departamentet, Punonjësit, Projektet dhe Listë-pagesat, të gjitha të lidhura mes tyre përmes Çelësave të Huaj (Foreign Keys) dhe tabelave bashkuese.')

# P[22]: Kjo platforma do beje...
set_run_text(doc.paragraphs[22], 
    'Kjo platformë do bëjë administrimin qendror të punonjësve, modifikimin e roleve të tyre në departamente të ndryshme, alokimin e orëve të punës në projekte masive dhe gjenerimin automatik të listë-pagesave (payroll) me llogaritje neto në nivel databaze. Aplikacioni kombinon performancën e lartë të databazës me një ndërfaqe luksoze (Frontend: React, Tailwind CSS, Framer Motion) dhe integron standarde sigurie inovative si WebAuthn/Windows Hello dhe PIN Autorizimi për çdo veprim kritik në databazë.')

# P[33]: Fjale kyce
set_run_text(doc.paragraphs[33], 
    'Fjalë kyçe: Burime Njerëzore, PostgreSQL, Supabase, Menaxhim Projektesh, Listë-pagesa, Normalizim, React, WebAuthn, Tailwind CSS')


# ===== KAPITULLI I CONTENT (P[78] onwards) =====

# P[80]: Vizioni - it's bold, we fill the empty paragraphs after it (P[81]-P[88])
# Let's use P[81] through P[88] for the Vizioni text
set_run_text(doc.paragraphs[81], 
    'Të krijojmë një panel administrimi "Enterprise" modern, të sigurt dhe super-reagues që ndihmon kompanitë e mëdha të optimizojnë menaxhimin e stafit, saktësinë e buxheteve dhe shpejtësinë e vendimmarrjes. Sistemi duhet të jetë i aftë të trajtojë të dhëna reale, të sigurojë integritetin referencial të databazës dhe të ofrojë një përvojë përdoruesi të nivelit të lartë me animacione cinematike dhe siguri biometrike.',
    size=Pt(12), bold=False)
doc.paragraphs[81].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY


# P[90]: Qellimet kryesore (bold header, keep it)
# P[91], P[92], P[93]: numbered goals
set_run_text(doc.paragraphs[91],
    '1. Menaxhim Qendror: Mundësia për të parë, shtuar, modifikuar dhe transferuar punonjës ndërmjet departamenteve me një klikim, duke përditësuar automatikisht databazën në kohë reale.',
    size=Pt(12))

set_run_text(doc.paragraphs[92],
    '2. Ndjekja e Kostove dhe Buxheteve: Integrimi real-time i kostove të projekteve dhe shpenzimeve totale të pagave në një Dashboard qendror (Pasqyra Qendrore), ku çdo metrikë lexohet direkt nga databaza.',
    size=Pt(12))

set_run_text(doc.paragraphs[93],
    '3. Automatizim Financiar dhe Siguri Inovative: Llogaritja automatike në databazë e pagës neto bazuar në formulën (Paga Bazë + Bonuse - Zbritje Taksash), si dhe mbrojtja e çdo ndryshimi kritik përmes sistemeve biometrike Windows Hello (WebAuthn) ose kodeve mbrojtëse PIN.',
    size=Pt(12))


# P[96]: Fazat dhe koha (bold header, keep)
# P[97], P[98], P[99] are empty - fill them
set_run_text(doc.paragraphs[97],
    'Faza 1 (2 Ditë): Skematizimi i Databazës E-R, krijimi i tabelave në Supabase (PostgreSQL), përcaktimi i çelësave primarë (UUID), çelësave të huaj (Foreign Keys) dhe funksioneve automatike si Generated Columns për llogaritjen e pagës neto.',
    size=Pt(12))

set_run_text(doc.paragraphs[98],
    'Faza 2 (3 Ditë): Zhvillimi i ndërfaqes së jashtme (UI) në React me Vite, stilizimi me Tailwind CSS v4 duke përdorur estetikë luksoze (ngjyra ivory, beige, ari) dhe Framer Motion për animacione cinematike. Krijimi i moduleve: Pasqyra Qendrore, Departamentet, Punonjësit, Projektet, Listë-pagesat.',
    size=Pt(12))

set_run_text(doc.paragraphs[99],
    'Faza 3 (2 Ditë): Lidhja e frontend-it me Supabase API, testimi i veprimeve CRUD (Krijim, Lexim, Përditësim, Fshirje), integrimi i WebAuthn/Windows Hello për autorizimin biometrik dhe gjenerimi i të dhënave demonstruese (seed data) për prezantimin final.',
    size=Pt(12))


# P[100]: Ndarja e detyrave (header) - keep
# P[101]-P[117] are empty - fill with member duties
set_run_text(doc.paragraphs[101],
    'Klerti Malaj: Arkitektura dhe skematizimi i databazës (ER Diagram), krijimi i skripteve SQL për tabelat dhe marrëdhëniet, implementimi i Generated Columns për llogaritjen automatike të pagës neto, normalizimi 1NF-3NF-BCNF.',
    size=Pt(12))

set_run_text(doc.paragraphs[102],
    'Roan Balla: Zhvillimi i modulit të Punonjësve (CRUD) dhe Departamenteve, implementimi i funksionalitetit të transferimit të punonjësve ndërmjet departamenteve, lidhja me Supabase API.',
    size=Pt(12))

set_run_text(doc.paragraphs[103],
    'Stiven Lleshi: Zhvillimi i modulit të Projekteve dhe tabelës bashkuese (punonjes_projekt), implementimi i angazhimit të punonjësve në projekte me orë pune javore, menaxhimi i marrëdhënieve Many-to-Many.',
    size=Pt(12))

set_run_text(doc.paragraphs[104],
    'Noel Lici: Krijimi i Dashboard-it qendror (Pasqyra Qendrore) me metrika dinamike, zhvillimi i grafikut të performancës operacionale dhe aktiviteteve të fundit, stilizimi i ndërfaqes me Tailwind CSS v4.',
    size=Pt(12))
doc.paragraphs[104].alignment = None

set_run_text(doc.paragraphs[105],
    'Levi Lico: Implementimi i sistemit të sigurisë (AdminAuthModal) me WebAuthn/Windows Hello dhe PIN fallback, krijimi i modulit të Listë-pagesave (Payroll), testimi i përgjithshëm dhe dokumentimi.',
    size=Pt(12))


# ===== SEKSIONET E KAPITULLIT I: Normalizimi =====
# We need to add the actual normalization content.
# The content sections go after P[78] (the chapter title). 
# We have empty space at P[79], then Vizioni at P[80].
# But the TOC references 1.1, 1.2, 1.3, 1.4 which should come BEFORE Vizioni.
# Let me use the empty paragraphs P[82]-P[88] for the normalization subsections
# Actually looking at the structure more carefully:
# P[78] = Chapter title
# P[79] = empty
# P[80] = Vizioni (bold header)
# P[81]-P[88] = empty (used P[81] for vizioni text)
# P[82]-P[88] = still empty, let's use them for normalization content

set_run_text(doc.paragraphs[82], 
    '1.1 Varësitë Funksionale', bold=True, size=Pt(13))
doc.paragraphs[82].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[83],
    'Në databazën tonë kemi përcaktuar pesë entitete kryesore me këto varësi: punonjesi_id → (emri, mbiemri, email, roli_pozicioni, departamenti_id); departamenti_id → (emri_departamentit, lokacioni); projekti_id → (emri_projektit, buxheti, data_fillimit, data_perfundimit); paga_id → (punonjesi_id, muaji, viti, paga_baze, bonuse, zbritje_taksa, paga_neto); (projekti_id, punonjesi_id) → oret_e_punes_ne_jave. Çdo çelës primar identifikon në mënyrë unike rekordin e tij dhe asnjë atribut jo-çelës nuk varet nga një nën-bashkësi e çelësit.',
    size=Pt(12), bold=False)
doc.paragraphs[83].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[84],
    '1.2 Analiza e Anomalive', bold=True, size=Pt(13))
doc.paragraphs[84].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[85],
    'Në një dizajn të papërpunuar (pa normalizim), nëse do të ruanim të dhënat e departamentit direkt tek tabela e punonjësve, do të përballeshim me: Anomali Përditësimi (Update Anomaly) - nëse zyra ndryshon adresë, do të duhej të modifikonim qindra rekorde njëherësh; Anomali Shtimi (Insert Anomaly) - nuk do të mund të regjistrohej departament i ri pa pasur së paku një punonjës; Anomali Fshirjeje (Delete Anomaly) - nëse fshihen të gjithë punonjësit, do të humbej edhe informacioni i departamentit. Këto anomali u eleminuan përmes ndarjes së tabelave dhe përdorimit të Çelësave të Huaj (Foreign Keys).',
    size=Pt(12), bold=False)
doc.paragraphs[85].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[86],
    '1.3 Hapat e Normalizimit', bold=True, size=Pt(13))
doc.paragraphs[86].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[87],
    'Hapi 1: Identifikimi i entiteteve kryesore (Departamentet, Punonjësit, Projektet, Pagat) dhe përcaktimi i Çelësave Primarë si identifikues unikë. Hapi 2: Përcaktimi i marrëdhënieve Një-me-Shumë (One-to-Many) - një departament ka shumë punonjës, një punonjës ka shumë paga. Hapi 3: Krijimi i tabelës bashkuese punonjes_projekt për marrëdhënien Shumë-me-Shumë (Many-to-Many) mes punonjësve dhe projekteve, me atributin shtesë oret_e_punes_ne_jave. Hapi 4: Implementimi i Generated Column në PostgreSQL për llogaritjen automatike të pagës neto: paga_neto = paga_baze + bonuse - zbritje_taksa.',
    size=Pt(12), bold=False)
doc.paragraphs[87].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[88],
    '1.4 Format Normale (1NF, 2NF, 3NF, BCNF)', bold=True, size=Pt(13))
doc.paragraphs[88].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

set_run_text(doc.paragraphs[89],
    '1NF: Të gjitha fushat mbajnë vlera atomike - çdo punonjës ka vetëm një emër, një mbiemër dhe një email unik. Nuk ka grupe të përsëritura ose vlera shumëfishta në asnjë qelizë. 2NF: Të gjitha atributet jo-çelës varen plotësisht nga çelësi primar i plotë. Në tabelën punonjes_projekt, atributi oret_e_punes_ne_jave varet nga çelësi i përbërë (projekti_id, punonjesi_id) dhe jo vetëm nga njëri prej tyre. 3NF: Nuk ka varësi kalimtare (transitive dependencies). Lokacioni i departamentit nuk ruhet tek punonjësi, por në tabelën e veçantë departamentet, duke eleminuar varësinë punonjesi_id → departamenti_id → lokacioni. BCNF: Çdo përcaktues (determinant) në çdo varësi funksionale është një superçelës, duke eleminuar plotësisht anomalitë e mbivendosura dhe duke garantuar integritetin maksimal të databazës.',
    size=Pt(12), bold=False)
doc.paragraphs[89].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY


# ===== PERFUNDIME DHE REKOMANDIME =====
# P[118] is the header (bold), P[119] is empty
set_run_text(doc.paragraphs[119],
    'Projekti dëshmoi me sukses rëndësinë e dizenjimit të saktë dhe normalizimit të një baze të dhënash relationale (RDBMS) duke përdorur PostgreSQL përmes platformës Supabase. Ndarja rigoroze e entiteteve në tabela të veçanta eliminoi thelbësisht anomalitë e përditësimit, shtimit dhe fshirjes, duke mundësuar një performancë tepër të lartë edhe kur paneli qendror mbledh agregate financiare në kohë reale. Implementimi i tabelës bashkuese punonjes_projekt demonstroi trajtimin e saktë të marrëdhënieve Many-to-Many, ndërsa Generated Columns solli automatizimin e llogaritjeve financiare direkt në nivel databaze. Funksionalitete shtesë si siguria biometrike (Windows Hello/WebAuthn) i japin projektit një dimension enterprise të vërtetë. Rekomandime për të ardhmen: Aplikacioni mund të zgjerohet duke implementuar Row Level Security (RLS) në nivel databaze për të kufizuar aksesin sipas roleve, si dhe shtimin e një moduli raportimi me eksportim PDF/Excel të listë-pagesave dhe statistikave mujore.',
    size=Pt(12), bold=False)
doc.paragraphs[119].alignment = WD_ALIGN_PARAGRAPH.JUSTIFY


# ===== SAVE =====
output_path = r'C:\Users\KM\Downloads\Template projektiDB 2026.docx'
doc.save(output_path)
print(f"Dokumenti u ruajt me sukses ne: {output_path}")
