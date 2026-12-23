"""Builds the syllabus PDFs in public/documents.

    pip install reportlab
    python3 scripts/syllabus/build.py

Topic names come from src/app/data/db.json, so rerun this after the curriculum
changes. The wording for each grade is in content.json next to this file.
"""
import json
import re
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import Image, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[2]
INK, GREY, BRAND = colors.HexColor('#1e293b'), colors.HexColor('#64748b'), colors.HexColor('#4338ca')
TINT = colors.HexColor('#eef2ff')
MARGIN = 62


def style(name, size, colour=INK, font='Helvetica', **more):
    more.setdefault('leading', size * 1.4)
    return ParagraphStyle(name, fontName=font, fontSize=size, textColor=colour, **more)


TITLE = style('title', 22, font='Helvetica-Bold', alignment=TA_CENTER, spaceAfter=8)
SUBTITLE = style('subtitle', 12, GREY, alignment=TA_CENTER)
HEADING = style('heading', 16, font='Helvetica-Bold', spaceBefore=28, spaceAfter=6)
BODY = style('body', 10, GREY, spaceAfter=8)
GRADE = style('grade', 22, font='Helvetica-Bold', spaceAfter=2)
BAND = style('band', 10, BRAND, 'Helvetica-Bold', spaceAfter=6)
TOPIC = style('topic', 10, leading=12.4)
NUMBER = style('number', 10, BRAND, 'Helvetica-Bold', leading=12.4)
LABEL = style('label', 8.5, BRAND, 'Helvetica-Bold', spaceAfter=4)
QUOTE = style('quote', 9, colors.HexColor('#334155'), 'Helvetica-Oblique')


def clean(text):
    """The built-in fonts can't draw Tamil, so drop bracketed Tamil script."""
    text = re.sub(r'\s*\([^()]*[\u0B80-\u0BFF][^()]*\)', '', text)
    text.encode('cp1252')  # fail loudly rather than print black boxes
    return escape(text)


def boxed(flowables, width):
    table = Table([[flowables]], colWidths=[width])
    table.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), TINT),
                               ('LEFTPADDING', (0, 0), (-1, -1), 10), ('RIGHTPADDING', (0, 0), (-1, -1), 10),
                               ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
    return table


def topics_for(db, subject_key):
    for grade in db['grades']:
        number = int(grade['gradeId'].split('-')[1])
        for subject in grade['subjects']:
            if subject['subjectId'].startswith(subject_key):
                yield number, [level['levelName'] for level in subject['levels']]


def build(doc_content, db, today):
    out = ROOT / 'public' / 'documents' / doc_content['file']
    doc = SimpleDocTemplate(str(out), pagesize=letter, title=f"WonderPupil {doc_content['title']}",
                            author='WonderPupil', subject='Curriculum and syllabus guide',
                            leftMargin=MARGIN, rightMargin=MARGIN, topMargin=52, bottomMargin=46)
    width = doc.width
    # Shrink a long title to fit one line rather than strand its last word.
    size = min(TITLE.fontSize, TITLE.fontSize * (width - 14) / stringWidth(doc_content['title'], TITLE.fontName, TITLE.fontSize))
    title = ParagraphStyle('fitted', TITLE, fontSize=size, leading=size * 1.4)
    logo = Image(str(ROOT / 'public' / 'logo-horizontal.png'), width=190, height=190 * 185 / 1000)
    story = [Spacer(1, 30), logo, Spacer(1, 22), Paragraph(clean(doc_content['title']), title),
             Paragraph('Grades 1 – 10 · A reference for parents', SUBTITLE),
             Paragraph(f'Generated {today.day} {today:%B %Y}', SUBTITLE),
             Paragraph('About this guide', HEADING)]
    story += [Paragraph(clean(p), BODY) for p in doc_content['intro']]

    for number, topics in topics_for(db, doc_content['key']):
        if str(number) not in doc_content['grades']:
            continue
        grade = doc_content['grades'][str(number)]
        rows = [[Paragraph(str(i), NUMBER), Paragraph(clean(name), TOPIC)] for i, name in enumerate(topics, 1)]
        table = Table(rows, colWidths=[24, width - 24])
        table.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'),
                                   ('TOPPADDING', (0, 0), (-1, -1), 1), ('BOTTOMPADDING', (0, 0), (-1, -1), 1)]))
        story += [PageBreak(), Paragraph(f'Grade {number}', GRADE), Paragraph(clean(grade['band']), BAND),
                  Paragraph(clean(grade['description']), BODY), table, Spacer(1, 12),
                  boxed([Paragraph('BY THE END, WE AIM FOR', LABEL)]
                        + [Paragraph(f'“{clean(q)}”', QUOTE) for q in grade['quotes']], width)]

    doc.build(story)
    return out


if __name__ == '__main__':
    database = json.loads((ROOT / 'src' / 'app' / 'data' / 'db.json').read_text(encoding='utf-8'))
    content = json.loads(Path(__file__).with_name('content.json').read_text(encoding='utf-8'))
    for entry in content.values():
        print('wrote', build(entry, database, date.today()).relative_to(ROOT))
