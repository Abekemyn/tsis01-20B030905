#!/usr/bin/env python3
"""Build submission/05_presentation.pptx (TSIS #01)."""
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "submission", "05_presentation.pptx")

INK = RGBColor(0x17, 0x17, 0x1C)
ACC = RGBColor(0x3B, 0x4F, 0xD8)
SOFT = RGBColor(0x4A, 0x4A, 0x55)
PAPER = RGBColor(0xF7, 0xF6, 0xF2)

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]
W, H = prs.slide_width, prs.slide_height


def bg(slide, color=PAPER):
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = color


def box(slide, l, t, w, h):
    tb = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tb.text_frame.word_wrap = True
    return tb.text_frame


def para(tf, text, size=18, color=INK, bold=False, first=False, align=PP_ALIGN.LEFT, bullet=False):
    p = tf.paragraphs[0] if first else tf.add_paragraph()
    p.alignment = align
    r = p.add_run()
    r.text = ("•  " + text) if bullet else text
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.color.rgb = color
    r.font.name = "Calibri"
    p.space_after = Pt(6)
    return p


def accent_bar(slide):
    from pptx.enum.shapes import MSO_SHAPE
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(0.18), H)
    s.fill.solid(); s.fill.fore_color.rgb = ACC; s.line.fill.background()


def content(title, kicker, bullets):
    s = prs.slides.add_slide(BLANK)
    bg(s); accent_bar(s)
    k = box(s, 0.7, 0.5, 12, 0.5)
    para(k, kicker.upper(), 13, ACC, True, first=True)
    t = box(s, 0.7, 0.9, 12, 1.0)
    para(t, title, 32, INK, True, first=True)
    c = box(s, 0.8, 2.1, 11.8, 4.8)
    for i, b in enumerate(bullets):
        if isinstance(b, tuple):
            para(c, b[0], 20, INK, True, first=(i == 0), bullet=True)
            for sub in b[1]:
                p = para(c, sub, 16, SOFT, False, bullet=False)
                p.level = 1
        else:
            para(c, b, 20, INK, False, first=(i == 0), bullet=True)
    return s


# 1 — title
s = prs.slides.add_slide(BLANK)
bg(s, INK)
tf = box(s, 0.9, 2.4, 11.5, 2.5)
para(tf, "Personal Portfolio Website", 44, RGBColor(0xFF, 0xFF, 0xFF), True, first=True)
para(tf, "Abubakir Yntykbayev  ·  Qazaqsha / Русский / English", 22, RGBColor(0x8A, 0xA0, 0xFF))
para(tf, "TSIS #01 · Software Engineering (KBTU) · Student ID 20B030905", 16, RGBColor(0xC9, 0xC9, 0xD2))
para(tf, "Release v1.0 · Preview: https://tsis.systeam.kz", 14, RGBColor(0xC9, 0xC9, 0xD2))

content("Goal & audience", "Why",
        ["A fast, honest, trilingual personal site (kk / ru / en)",
         "Audiences: recruiters & partners, the university, trilingual readers, screen-reader / mobile users",
         "Runs as plain static files on free hosting (InfinityFree) — no build step"])

content("Requirements", "What",
        ["Two iterations: core (switching, projects, responsive, contact) then polish (privacy, a11y, education)",
         "10 functional + 8 non-functional requirements; 8 user stories, each with a Given/When/Then AC",
         "Every requirement is testable and traced to the test suite",
         "Content rule: only verified facts; unverified items become TODOs, not guesses"])

content("Design & architecture", "How",
        [("Client-side i18n (one DOM + dictionary) over 3 pages per language", ["instant switch, one source of truth, persists in localStorage"]),
         ("No framework, semantic HTML + vanilla JS", ["zero build, tiny payload, works offline and on any static host"]),
         ("Email + GitHub contact, no form", ["no back end, no stored visitor data, has_auth = false"])])

content("The site", "Build",
        ["7 content sections + a privacy page, all with stable data-section / data-testid hooks",
         "Original editorial design, light/dark, responsive to 375 px, reduced-motion aware",
         "Self-made SVG monogram & icons; system fonts — no third-party assets",
         "Human-written Kazakh, reviewed for quality (no machine-mush)"])

content("Testing", "Proof",
        ["22 automated checks in real headless Chrome — 22 / 22 PASS",
         "Covers: language switch & persistence, sections, metadata, alt text, 375 px overflow, HTTPS-only, broken links, i18n key parity",
         "Plus manual tests; the with-another-person usability test is left for the owner (not fabricated)",
         "Two real defects found & fixed: CSS typo, unreliable project links"])

content("AI use & independent review", "Honesty",
        ["Full AI use allowed — AI as pair-programmer, every decision owned & verified",
         "Initial prompt saved BEFORE the first code; 6 real exchange logs (planning → review)",
         "A SEPARATE agent reviewed the site; findings verified by hand",
         "9 accepted, 1 corrected (kept overflow guard + added a real overflow test), 4 rejected with reasons"])

content("Deployment", "Ship",
        ["Production: live on the owner's server — nginx serves src/ over HTTPS at tsis.systeam.kz",
         "InfinityFree was proposed in the assignment but deliberately not used (own server instead)",
         "HTTP->HTTPS redirect; .git not exposed; pre-push secret scan clean",
         "Released as v1.0; rollback via Git"])

content("Hand-off (owner TODO)", "Next",
        ["Confirm the 'one billion' wording (currency) and hobbies",
         "Fill the group number in submission.json",
         "Run the with-another-person usability test (T22)",
         "Hosting is done (own server, tsis.systeam.kz); no InfinityFree upload pending"])

# closing
s = prs.slides.add_slide(BLANK)
bg(s, INK)
tf = box(s, 0.9, 2.7, 11.5, 2.0)
para(tf, "Thank you", 40, RGBColor(0xFF, 0xFF, 0xFF), True, first=True)
para(tf, "Repo: github.com/Abekemyn/tsis01-20B030905", 18, RGBColor(0x8A, 0xA0, 0xFF))
para(tf, "Preview: https://tsis.systeam.kz", 18, RGBColor(0x8A, 0xA0, 0xFF))

prs.save(OUT)
print("saved", OUT, "slides:", len(prs.slides._sldIdLst))
