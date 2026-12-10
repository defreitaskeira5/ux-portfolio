"""Turn the built site (dist/) into a self-contained preview folder.

Used only to publish private previews for review: links become relative and
stylesheets are inlined, so the pages work inside a preview viewer.
It builds the site itself with PUBLIC_SHOW_PLACEHOLDERS=true, so review-only placeholders
(the "Project three" cards on Home) appear here but never in a normal, public build.
Usage: python3 scripts/make-preview.py <output-folder>
"""
import glob, os, re, shutil, subprocess, sys

out = os.path.abspath(sys.argv[1])
subprocess.run(['npx', 'astro', 'build'], check=True, stdout=subprocess.DEVNULL,
               env={**os.environ, 'PUBLIC_SHOW_PLACEHOLDERS': 'true'})
shutil.rmtree(out, ignore_errors=True)
shutil.copytree('dist', out)
os.chdir(out)
for extra in ('404.html', 'cv'):
    if os.path.isdir(extra): shutil.rmtree(extra)
    elif os.path.exists(extra): os.remove(extra)
css = {os.path.basename(f): open(f).read() for f in glob.glob('_astro/*.css')}

def target(path):
    p, _, frag = path.partition('#')
    frag = f'#{frag}' if frag else ''
    if re.search(r'\.[a-z0-9]+$', p): return p.lstrip('/') + frag
    p = p.strip('/')
    return (f'{p}/index.html' if p else 'index.html') + frag

for dp, _, files in os.walk('.'):
    for f in files:
        if not f.endswith('.html'): continue
        fp = os.path.join(dp, f)
        depth = 0 if dp == '.' else os.path.relpath(dp, '.').count(os.sep) + 1
        s = open(fp).read()
        up = '../' * depth
        s = re.sub(r'<link rel="stylesheet" href="[^"]*_astro/([^"]+\.css)">', lambda m: f'<style>{css[m.group(1)]}</style>', s)
        s = re.sub(r'(href|src)="(/[^"]*)"', lambda m: f'{m.group(1)}="{up}{target(m.group(2))}"', s)
        s = re.sub(r'srcset="([^"]*)"', lambda m: 'srcset="' + re.sub(r'(^|, ?)/', lambda n: n.group(1) + up, m.group(1)) + '"', s)
        s = re.sub(r'url\((["\']?)/(_astro/[^)"\']+)\1\)', lambda m: f'url({m.group(1)}{up}{m.group(2)}{m.group(1)})', s)
        s = s.replace('</title>', '</title><meta name="claude:search" content="Work-in-progress preview of a bilingual English and Spanish UX/UI designer portfolio website: home, work overview, case studies and about; the Contact link goes to the contact section on Home.">', 1)
        open(fp, 'w').write(s)
for f in glob.glob('_astro/*.css') + glob.glob('_astro/*.woff'): os.remove(f)
# Preview hosts reserve names starting with "_", so the asset folder is renamed.
if os.path.isdir('_astro'): os.rename('_astro', 'astro')
for dp, _, files in os.walk('.'):
    for f in files:
        if f.endswith('.html'):
            fp = os.path.join(dp, f); s = open(fp).read().replace('_astro/', 'astro/'); open(fp, 'w').write(s)
print('preview ready:', sorted(glob.glob('**/*.html', recursive=True)))
