"""Make markdown more bullet-pointed without dropping any words.

- Prose paragraphs become bullet lists, one sentence per bullet.
- Long list items (3+ sentences, or 2 sentences over 40 words) keep their first
  sentence and move the rest into sub-bullets underneath.
Tables, headings, block quotes, stat tiles and rules are left alone.
"""
import re

ABBR = {'e.g', 'i.e', 'vs', 'etc', 'dr', 'mr', 'mrs', 'ms', 'st', 'no', 'inc', 'ltd', 'co', 'jr', 'sr', 'v',
        'approx', 'cf', 'al', 'u.s', 'u.k', 'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept',
        'oct', 'nov', 'dec', 'p', 'pp', 'vol', 'fig', 'prof', 'gen', 'rep', 'sen', 'gov', 'mt', 'op', 'ed', 'eds'}
LIST_RE = re.compile(r'^(\s*)([-*•]|\d+[.)])\s+(.*)$')
BLOCK_RE = re.compile(r'^(#{1,6}\s|\||>|!stat\s|---\s*$)')
CLOSERS = '"”’\')'


def sentences(text):
    """Split at sentence ends that sit outside bold, brackets and source tags."""
    out, start, bold, depth, i, n = [], 0, False, 0, 0, len(text)
    while i < n:
        if text.startswith('**', i):
            bold = not bold; i += 2; continue
        c = text[i]
        if c in '([':
            depth += 1
        elif c in ')]':
            depth = max(0, depth - 1)
        elif c in '.!?' and not bold and depth == 0:
            j = i + 1
            while j < n and text[j] in CLOSERS:
                j += 1
            if j < n and text[j] == ' ':
                k = j + 1
                nxt = text[k:k + 3]
                starts = (nxt[:1].isupper() or nxt[:1].isdigit() or nxt[:1] in '"“' or
                          (nxt.startswith('**') and (nxt[2:3].isupper() or nxt[2:3].isdigit() or nxt[2:3] in '"“')))
                word = re.search(r'([A-Za-z.]+)$', text[start:i])
                w = (word.group(1) if word else '').lower().strip('.')
                if starts and c == '.' and (w in ABBR or re.fullmatch(r'[a-z]', w)):
                    starts = False
                if starts:
                    out.append(text[start:j].strip()); start = k; i = k; continue
        i += 1
    tail = text[start:].strip()
    if tail:
        out.append(tail)
    return out


def clauses(text):
    """Split at top-level semicolons (outside bold and brackets)."""
    out, start, bold, depth, i = [], 0, False, 0, 0
    while i < len(text):
        if text.startswith('**', i):
            bold = not bold; i += 2; continue
        c = text[i]
        if c in '([': depth += 1
        elif c in ')]': depth = max(0, depth - 1)
        elif c == ';' and not bold and depth == 0:
            out.append(text[start:i].strip()); start = i + 1
        i += 1
    out.append(text[start:].strip())
    return [x for x in out if x]


def words(s):
    return len(re.findall(r'\w+', s))


def bulletify(src, unit=2, split_items=True):
    lines = src.split('\n')
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        if not line.strip() or BLOCK_RE.match(line.strip()):
            out.append(line); i += 1; continue
        m = LIST_RE.match(line)
        if m:
            indent, marker, text = m.group(1), m.group(2), m.group(3)
            i += 1
            # continuation lines (indented, not a marker, not a block) belong to this item
            while i < len(lines) and lines[i].strip() and not LIST_RE.match(lines[i]) \
                    and not BLOCK_RE.match(lines[i].strip()) and lines[i].startswith(' '):
                text += ' ' + lines[i].strip(); i += 1
            ss = sentences(text) if split_items else [text]
            if len(ss) >= 3 or (len(ss) == 2 and words(text) > 40):
                out.append(f'{indent}{marker} {ss[0]}')
                # children go one level deeper than this item (match existing children if any)
                child = indent + ' ' * unit
                if i < len(lines):
                    nm = LIST_RE.match(lines[i])
                    if nm and len(nm.group(1)) > len(indent):
                        child = nm.group(1)
                out += [f'{child}- {s}' for s in ss[1:]]
            elif split_items and len(ss) == 1 and words(text) > 25 and len(clauses(text)) >= 2:
                cs = clauses(text)
                child = indent + ' ' * unit
                if i < len(lines):
                    nm = LIST_RE.match(lines[i])
                    if nm and len(nm.group(1)) > len(indent):
                        child = nm.group(1)
                lab = re.match(r'^(\*\*[^*]+:\*\*)\s+(.*)$', cs[0])
                if lab:  # "**Label:** a; b; c" -> label, then one sub-bullet per clause
                    out.append(f'{indent}{marker} {lab.group(1)}')
                    cs[0] = lab.group(2)
                    out += [f'{child}- {c[:1].upper() + c[1:] if c[:1].islower() and not c.startswith(('e.g', 'i.e')) else c}' for c in cs]
                else:
                    out.append(f'{indent}{marker} {cs[0]}')
                    out += [f'{child}- {c}' for c in cs[1:]]
            else:
                out.append(f'{indent}{marker} {text}')
            continue
        # prose paragraph
        para = []
        while i < len(lines) and lines[i].strip() and not LIST_RE.match(lines[i]) and not BLOCK_RE.match(lines[i].strip()):
            para.append(lines[i].strip()); i += 1
        ss = sentences(' '.join(para))
        out += [f'- {s}' for s in ss]
    return '\n'.join(out)
