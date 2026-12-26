"""Render one-page, selectable Chinese and English resumes from shared site data.

Dependencies: reportlab==4.4.9, fonttools==4.59.0.
Noto Sans SC is downloaded from its pinned upstream release, verified, subset,
and embedded. The resulting PDFs do not require fonts on the reader's device.
Font license: https://github.com/notofonts/noto-cjk/blob/Sans2.004/LICENSE
Set RESUME_FONT_CACHE to reuse an existing download across builds.
"""

import argparse
import copy
import hashlib
import json
import os
from pathlib import Path
import re
import string
import tempfile
import urllib.request
from xml.sax.saxutils import escape

from fontTools import subset
from fontTools.ttLib import TTFont as SourceFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph


FONT_URL = (
    "https://raw.githubusercontent.com/notofonts/noto-cjk/"
    "Sans2.004/Sans/Variable/TTF/Subset/NotoSansSC-VF.ttf"
)
FONT_SHA256 = "d68bafcb48a2707749396aa12bbbd833cb70401f3a9a689fd2902c7e0d295964"
FONT_FILENAME = "NotoSansSC-VF-Sans2.004.ttf"
PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 36
CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN
INK = HexColor("#282420")
BODY = HexColor("#423c36")
MUTED = HexColor("#675e57")
ACCENT = HexColor("#963d26")
RULE = HexColor("#e6d7cc")
HEADER = HexColor("#fcf4eb")

LABELS = {
    "zh": {
        "education": "教育背景",
        "internship": "实习经历",
        "projects": "项目经历",
        "activities": "校园与社会实践",
        "skills": "技能与语言",
        "portfolio": "作品集",
    },
    "en": {
        "education": "EDUCATION",
        "internship": "INTERNSHIP",
        "projects": "SELECTED PROJECTS",
        "activities": "CAMPUS & VOLUNTEERING",
        "skills": "SKILLS & LANGUAGES",
        "portfolio": "Portfolio",
    },
}


def clean(value):
    # Ordinary hyphens remain reliable in PDF extraction and application forms.
    return re.sub(r"[\u2010-\u2015\u2212]", "-", str(value))


def markup(value):
    return escape(clean(value))


def source_font():
    directory = Path(os.environ.get(
        "RESUME_FONT_CACHE", str(Path(tempfile.gettempdir()) / "personal-site-resume-fonts")
    ))
    directory.mkdir(parents=True, exist_ok=True)
    destination = directory / FONT_FILENAME
    if destination.exists() and hashlib.sha256(destination.read_bytes()).hexdigest() == FONT_SHA256:
        return destination
    request = urllib.request.Request(FONT_URL, headers={"User-Agent": "personal-site-resume-build"})
    with urllib.request.urlopen(request, timeout=60) as response:
        payload = response.read()
    if hashlib.sha256(payload).hexdigest() != FONT_SHA256:
        raise ValueError("Noto Sans SC download failed its SHA-256 integrity check.")
    with tempfile.NamedTemporaryFile(dir=directory, suffix=".ttf", delete=False) as temporary:
        temporary.write(payload)
        temporary_path = Path(temporary.name)
    temporary_path.replace(destination)
    return destination


def register_fonts(data, directory):
    all_text = clean(json.dumps(data, ensure_ascii=False)) + json.dumps(LABELS, ensure_ascii=False)
    all_text += string.printable + " · •"
    font = SourceFont(source_font())
    missing = set(ord(char) for char in all_text if not char.isspace()) - set(font.getBestCmap())
    if missing:
        raise ValueError(f"Resume font lacks these characters: {''.join(chr(code) for code in sorted(missing))}")
    options = subset.Options()
    options.layout_features = []
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=all_text)
    subsetter.subset(font)
    for name, weight in [("Resume", 400), ("ResumeStrong", 600)]:
        instance = instantiateVariableFont(copy.deepcopy(font), {"wght": weight}, inplace=True)
        # ReportLab caches faces by PostScript name, which both weights inherit.
        postscript_name = "NotoSansSC-Regular" if weight == 400 else "NotoSansSC-SemiBold"
        for record in instance["name"].names:
            if record.nameID == 6:
                record.string = postscript_name.encode(record.getEncoding())
        instance.recalcTimestamp = False
        destination = directory / f"{name}.ttf"
        instance.save(destination)
        pdfmetrics.registerFont(TTFont(name, str(destination)))
    pdfmetrics.registerFontFamily("Resume", normal="Resume", bold="ResumeStrong")


class ResumePage:
    def __init__(self, destination, data, locale):
        self.data = data
        self.locale = locale
        self.labels = LABELS[locale]
        self.canvas = Canvas(str(destination), pagesize=A4, pageCompression=1, invariant=1)
        self.canvas.setTitle(f"{data['name']} | {'个人简历' if locale == 'zh' else 'Resume'}")
        self.canvas.setAuthor(data["name"])
        self.canvas.setSubject(data["title"])
        self.canvas.setCreator("Personal site / shared resume data")
        self.y = PAGE_HEIGHT - MARGIN

    def paragraph(self, text, size=10, leading=None, color=BODY, bold=False, gap=0, width=None, x=None):
        leading = leading or (14.5 if self.locale == "zh" else 13.7)
        style = ParagraphStyle(
            "resume", fontName="ResumeStrong" if bold else "Resume",
            fontSize=size, leading=leading, textColor=color, alignment=TA_LEFT,
            wordWrap="CJK" if self.locale == "zh" else None,
            allowWidows=0, allowOrphans=0,
        )
        paragraph = Paragraph(text, style)
        _, height = paragraph.wrap(width or CONTENT_WIDTH, PAGE_HEIGHT)
        self.y -= height
        if self.y < 37:
            raise ValueError(f"{self.locale} resume exceeds a single A4 page; shorten the content or adjust spacing.")
        paragraph.drawOn(self.canvas, MARGIN if x is None else x, self.y)
        self.y -= gap

    def section(self, title):
        self.y -= 8
        self.paragraph(markup(title), size=11.6, leading=16, color=ACCENT, bold=True, gap=3)
        self.canvas.setStrokeColor(RULE)
        self.canvas.setLineWidth(0.7)
        self.canvas.line(MARGIN, self.y + 1, PAGE_WIDTH - MARGIN, self.y + 1)
        self.y -= 5

    def entry(self, name, role, period="", url=None, demo=None):
        # Emit the title before its dates so the extracted text follows reading order.
        top = self.y
        date_size = 9
        right_text = url.removeprefix("https://") if url else clean(period)
        date_width = pdfmetrics.stringWidth(right_text, "Resume", date_size)
        heading = f'<b>{markup(name)}</b>  <font color="#675e57" size="9.4">  /  {markup(role)}</font>'
        if demo:
            target = "https://x132204x-web.github.io" + demo["href"]
            heading += (f' · <font color="#963d26" size="9.4">'
                        f'<link href="{escape(target)}"><u>{markup(demo["label"])}</u></link></font>')
        self.paragraph(heading, size=10.6, leading=15, color=INK,
                       width=CONTENT_WIDTH - date_width - 10, gap=2)
        if right_text:
            self.canvas.setFillColor(ACCENT if url else MUTED)
            self.canvas.setFont("Resume", date_size)
            right = PAGE_WIDTH - MARGIN
            self.canvas.drawRightString(right, top - 11, right_text)
            if url:
                self.canvas.linkURL(url, (right - date_width, top - 14, right, top))

    def bullets(self, highlights):
        for text in highlights:
            self.canvas.setFont("Resume", 9)
            self.canvas.setFillColor(ACCENT)
            self.canvas.drawString(MARGIN, self.y - 11, "•")
            self.paragraph(markup(text), x=MARGIN + 11, width=CONTENT_WIDTH - 11, gap=1)

    def experience(self, label, records):
        self.section(self.labels[label])
        for index, item in enumerate(records):
            if index:
                self.y -= 5
            self.entry(item["organization"], item["role"], item["period"])
            self.bullets(item["highlights"])

    def render(self):
        data, contact = self.data, self.data["contact"]
        self.canvas.setFillColor(HEADER)
        self.canvas.rect(0, PAGE_HEIGHT - 105, PAGE_WIDTH, 105, fill=1, stroke=0)
        self.y = PAGE_HEIGHT - 18
        self.paragraph(
            f'<b>{markup(data["name"])}</b>  <font size="12">{markup(data["alternateName"])}</font>',
            size=23, leading=29, color=INK, gap=3,
        )
        self.paragraph(markup(data["title"]), size=11, leading=15, color=ACCENT, bold=True, gap=5)
        portfolio = f"https://x132204x-web.github.io/{self.locale}/full/"
        self.paragraph(
            f'{markup(data["location"])}   ·   {markup(contact["phone"])}   ·   '
            f'<link href="mailto:{escape(contact["email"])}">{markup(contact["email"])}</link>   ·   '
            f'<link href="{escape(contact["github"])}">GitHub / {markup(contact["githubLabel"])}</link>',
            size=9.2, leading=13, gap=2,
        )
        self.paragraph(
            f'<link href="{portfolio}">{self.labels["portfolio"]}  {portfolio.removeprefix("https://")}</link>   ·   '
            f'<link href="{escape(contact["linkedin"])}">{markup(contact["linkedin"].removeprefix("https://www."))}</link>',
            size=9.2, leading=13, color=ACCENT,
        )
        self.y = PAGE_HEIGHT - 105
        self.section(self.labels["education"])
        for index, item in enumerate(data["education"]):
            if index:
                self.y -= 4
            self.entry(item["school"], item["degree"], item["period"])
            for note in item["notes"]:
                self.paragraph(markup(note), size=9.4, leading=13.2)

        self.experience("internship", data["internships"])
        self.section(self.labels["projects"])
        for index, project in enumerate(data["projects"]):
            if index:
                self.y -= 5
            heading = f'{project["name"]} · {project["category"]}'
            self.entry(heading, project["role"], project.get("period", ""), project.get("publicUrl"), project.get("demo"))
            self.bullets(project["highlights"])

        self.experience("activities", data["activities"])
        self.section(self.labels["skills"])
        for skill in data["skills"]:
            self.paragraph(
                f'<b>{markup(skill["category"])}</b>  |  {markup(" · ".join(skill["items"]))}',
                size=9.4, leading=14, gap=2,
            )
        self.canvas.showPage()
        self.canvas.save()
        return PAGE_HEIGHT - self.y


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, required=True)
    args = parser.parse_args()
    data = json.loads(args.data.read_text(encoding="utf-8"))
    args.output_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="personal-site-resume-render-") as temporary:
        directory = Path(temporary)
        register_fonts(data, directory)
        generated = []
        for locale in ("zh", "en"):
            name = f"resume-xia-shiqi-{locale}.pdf"
            destination = directory / name
            height = ResumePage(destination, data[locale], locale).render()
            generated.append((destination, args.output_dir / name))
            print(f"Rendered {name}: one A4 page, content ends {PAGE_HEIGHT - height:.1f} pt above bottom")
        # Publish both files only after both versions render without overflow.
        for source, destination in generated:
            destination.write_bytes(source.read_bytes())


if __name__ == "__main__":
    main()
