"""Turn the built site (dist/) into a self-contained preview folder.

Used only to publish private previews for review: links become relative and
stylesheets are inlined, so the pages work inside a preview viewer.
Usage: python3 scripts/make-preview.py <output-folder>
"""
import glob, os, re, shutil, sys

out = sys.argv[1]
shutil.rmtree(out, ignore_errors=True)
shutil.copytree('dist', out)
os.chdir(out)
for extra in ('404.html', 'cv'):
    if os.path.isdir(extra): shutil.rmtree(extra)
    elif os.path.exists(extra): os.remove(extra)
css = {os.path.basename(f): open(f).read() for f in glob.glob('_astro/*.css')}

def target(path):
    p = path.split('#')[0]
    if re.search(r'\.[a-z0-9]+$', p): return p.lstrip('/')
    p = p.strip('/')
    return f'{p}/index.html' if p else 'index.html'

for dp, _, files in os.walk('.'):
    for f in files:
        if not f.endswith('.html'): continue
        fp = os.path.join(dp, f)
        depth = 0 if dp == '.' else os.path.relpath(dp, '.').count(os.sep) + 1
        s = open(fp).read()
        s = re.sub(r'<link rel="stylesheet" href="[^"]*_astro/([^"]+\.css)">', lambda m: f'<style>{css[m.group(1)]}</style>', s)
        s = re.sub(r'(href|src)="(/[^"]*)"', lambda m: f'{m.group(1)}="{"../" * depth}{target(m.group(2))}"', s)
        s = s.replace('</title>', '</title><meta name="claude:search" content="Work-in-progress preview of a bilingual English and Spanish UX/UI designer portfolio website: home, work overview, case studies, about and contact.">', 1)
        open(fp, 'w').write(s)
shutil.rmtree('_astro', ignore_errors=True)
print('preview ready:', sorted(glob.glob('**/*.html', recursive=True)))
