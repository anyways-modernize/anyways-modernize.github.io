"""Turns the text of a post (markdown, without its header) into HTML. Used by "Build Blog Posts".

What you can write in a post:

  ## Step 1: Title        a numbered step on the path. "## Step: Title" counts by itself
  ::: note                a note. Also: ::: tip  and  ::: warning
  your text
  :::
  ::: note your text :::  the same on one line
  ```powershell           a code box. Rules for dynamic groups are recognised without a name
"""
import html
import re
import subprocess
import sys

NOTES = {'note': 'Note', 'tip': 'Tip', 'warning': 'Warning'}
LABELS = {'powershell': 'PowerShell', 'bash': 'Bash', 'shell': 'Bash', 'sh': 'Bash', 'json': 'JSON', 'yaml': 'YAML', 'xml': 'XML', 'html': 'HTML',
          'css': 'CSS', 'js': 'JavaScript', 'javascript': 'JavaScript', 'python': 'Python', 'http': 'HTTP', 'kql': 'KQL', 'kusto': 'KQL', 'rule': 'Rule', 'text': 'Text'}


def tidy(md):
    """One-line notes become normal notes, and every note gets the empty lines it needs"""
    out, code = [], False
    for line in md.split('\n'):
        if re.match(r'\s*(```|~~~)', line):
            code = not code
        one = None if code else re.match(rf'^:::\s*({"|".join(NOTES)})[ \t]+(.+?)[ \t]*:::[ \t]*$', line)
        if one:
            out += ['', f'::: {one[1]}', one[2], ':::', '']
        elif not code and re.match(r'^:::\s*\w', line):
            out += ['', line]
        elif not code and re.match(r'^:::\s*$', line):
            out += [line, '']
        else:
            out.append(line)
    return '\n'.join(out)


def span(css, text):
    return f'<span class="{css}">{text}</span>'


def paint(kind, code):
    """Colors for the two kinds of text that pandoc does not know: group rules and web requests"""
    if kind == 'rule':
        def one(m):
            t = m[0]
            return span('st', t) if t.startswith('&quot;') or t.startswith('"') else span('kw', t) if t in ('and', 'or', 'not', 'true', 'false', 'null') else span('op', t) if t[0] == '-' else span('va', t)
        return re.sub(r'(?:&quot;|").*?(?:&quot;|")|(?<![\w.])(?:device|user)\.[\w.]+|(?<![\w-])-\w+\b|\b(?:and|or|not|true|false|null)\b', one, code)
    if kind == 'powershell':                    # commands like Connect-MgGraph and options like -Scopes
        dash = r'<span class="op">-</span>'
        parts = re.split(r'(<span class="(?:st|co|va)">.*?</span>)', code, flags=re.S)
        for i in range(0, len(parts), 2):
            parts[i] = re.sub(rf'(?<![\w>-])([A-Z][a-zA-Z]+){dash}([A-Z]\w+)', lambda m: span('fu', f'{m[1]}-{m[2]}'), parts[i])
            parts[i] = re.sub(rf'(?<=\s){dash}([A-Za-z]\w*)', lambda m: span('op', f'-{m[1]}'), parts[i])
        return ''.join(parts)
    if kind == 'http':
        return re.sub(r'(?m)^(GET|POST|PATCH|PUT|DELETE)(\s+)(\S+)', lambda m: span('kw', m[1]) + m[2] + span('fu', m[3]), code)
    return code


def code_box(m):
    tail = '' if m[0].startswith('<div') or not m[0].endswith('</div>') else '\n</div>'
    kind = ((m['a'] or '') + ' ' + (m['b'] or '')).replace('sourceCode', '').replace('language-', '').split()
    kind, code = (kind[-1].lower() if kind else 'text'), m['code']
    if kind == 'text' and re.search(r'\b(?:device|user)\.\w+\s+-\w+', html.unescape(code)):
        kind = 'rule'
    return (f'<div class="am-code" data-lang="{kind}"><div class="am-code__bar"><span class="am-code__lang">{LABELS.get(kind, kind.title())}</span>'
            '<button class="am-code__copy" onclick="amCopy(this)"><span class="am-ic">⧉</span><span class="am-lbl">Copy</span></button></div>'
            f'<pre><code>{paint(kind, code)}</code></pre></div>' + tail)


PRE = r'<pre(?:[^>]*?\sclass="(?P<a>[^"]*)")?[^>]*>\s*<code(?:[^>]*?\sclass="(?P<b>[^"]*)")?[^>]*>(?P<code>.*?)</code>\s*</pre>'


def steps(page):
    """Every "Step" title and what follows it, until the next title, becomes a stop on the path"""
    parts, out, count = re.split(r'(?=<h2[ >])', page), [], 0
    for i, part in enumerate(parts):
        m = re.match(r'<h2([^>]*)>\s*(<del>)?\s*Step(?:\s+(\d+))?\s*:\s*(.*?)</h2>(.*)', part, re.S)
        if not m:
            out.append(part)
            continue
        count = int(m[3]) if m[3] else count + 1
        nxt = parts[i + 1] if i + 1 < len(parts) else ''
        last = not re.match(r'<h2[^>]*>\s*(<del>)?\s*Step(\s+\d+)?\s*:', nxt)
        css = 'step' + (' step--last' if last else '') + (' step--old' if m[2] else '')
        out.append(f'<section class="{css}"><h2{m[1]}><span class="step__n"><span class="sr">Step </span>{count}</span><span>{m[2] or ""}{m[4]}</span></h2>{m[5]}</section>\n')
    return ''.join(out)


def main():
    page = subprocess.run(['pandoc', '--from', 'markdown+fenced_divs', '--to', 'html'], input=tidy(sys.stdin.read()), capture_output=True, text=True, check=True).stdout
    page = re.sub(rf'(?:<div class="sourceCode"[^>]*>\s*)?{PRE}(?:\s*</div>)?', code_box, page, flags=re.S)
    for name, label in NOTES.items():
        page = re.sub(rf'<div class="{name}">', f'<div class="note note--{name}" role="note"><strong class="note__t">{label}</strong>', page)
    print(steps(page), end='')


if __name__ == '__main__':
    main()
