"""Builds the static site: src/template.html + src/<lang>.json -> index.html, es/index.html, pt/index.html, sitemap, robots.
Usage: python build.py  (no dependencies)."""
import json, pathlib, re

ROOT = pathlib.Path(__file__).parent
BASE = "https://erycson.github.io/Dendra/"
LANGS = {"en": ("", "en_US"), "es": ("es/", "es_ES"), "pt": ("pt/", "pt_BR")}

tpl = (ROOT / "src/template.html").read_text(encoding="utf-8")
en = json.loads((ROOT / "src/en.json").read_text(encoding="utf-8"))
for lang, (path, locale) in LANGS.items():
    t = json.loads((ROOT / f"src/{lang}.json").read_text(encoding="utf-8"))
    assert set(t) == set(en), (lang, set(en) ^ set(t))
    assert not any('"' in v for v in t.values() if isinstance(v, str)), f"{lang}: ASCII double quote breaks meta/JSON-LD"
    v = dict(t, lang=lang, path=path, og_locale=locale, base=BASE, root="../" if path else "", lang_home=path,
             stage_json=json.dumps(t["stage"], ensure_ascii=False).replace("'", "&#39;"),
             **{f"cur_{k}": "cur" if k == lang else "" for k in LANGS})
    html = re.sub(r"\{\{(\w+)\}\}", lambda m: str(v[m.group(1)]), tpl)
    assert "{{" not in html
    out = ROOT / path / "index.html"; out.parent.mkdir(exist_ok=True); out.write_text(html, encoding="utf-8")
    print("ok", out.relative_to(ROOT))

alt = "".join(f'<xhtml:link rel="alternate" hreflang="{k}" href="{BASE}{p}"/>' for k, (p, _) in LANGS.items())
urls = "".join(f"<url><loc>{BASE}{p}</loc>{alt}</url>" for p, _ in LANGS.values())
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
                                  f'xmlns:xhtml="http://www.w3.org/1999/xhtml">{urls}</urlset>\n', encoding="utf-8")
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n", encoding="utf-8")
(ROOT / ".nojekyll").write_text("", encoding="utf-8")
