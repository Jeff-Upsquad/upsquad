"""Convert a Claude Design `.dc.html` template into a React (JSX) markup component.

Claude Design files are HTML templates with `{{ expr }}` bindings, `<sc-for>` loops,
`<sc-if>` conditionals, inline style strings and a `<script type="text/x-dc">` logic
class. This tool converts the markup part deterministically; the logic class is
ported by hand into a component that passes its render values as `v`.

Usage:
    python3 tools/dc_to_jsx.py <design.dc.html> <out_markup.jsx> <out.css> \
        --name HomeMarkup --prefix hm

Output:
    out_markup.jsx  `export default function <name>({ v })` returning the markup.
                    Top-level bindings read from `v`; loop variables stay local.
    out.css         The design's <helmet> <style> block, scoped to `.<prefix>-root`,
                    with keyframes renamed `<prefix>-*`, plus `style-hover` rules.
"""
import argparse
import json
import re
from html.parser import HTMLParser

VOID = {'br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr'}
ATTR_MAP = {
    'class': 'className', 'for': 'htmlFor', 'onclick': 'onClick', 'tabindex': 'tabIndex',
    'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio',
    'srcset': 'srcSet', 'crossorigin': 'crossOrigin', 'autoplay': 'autoPlay',
}
FONT_VARS = {
    "'Plus Jakarta Sans'": 'display',
    "'Shantell Sans'": 'hand',
    "'Sometype Mono'": 'mono',
}
BIND = re.compile(r'\{\{\s*(.*?)\s*\}\}')


def camel(name):
    if name.startswith('-webkit-'):
        name = 'Webkit-' + name[len('-webkit-'):]
    parts = name.split('-')
    return parts[0] + ''.join(p[:1].upper() + p[1:] for p in parts[1:])


def split_decls(style):
    """Split a CSS declaration list on `;`, ignoring ones inside parens or quotes."""
    out, buf, depth, quote = [], '', 0, None
    for ch in style:
        if quote:
            buf += ch
            if ch == quote:
                quote = None
            continue
        if ch in '\'"':
            quote = ch
        elif ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        elif ch == ';' and depth == 0:
            out.append(buf)
            buf = ''
            continue
        buf += ch
    if buf.strip():
        out.append(buf)
    return [d for d in (x.strip() for x in out) if d]


class Converter(HTMLParser):
    def __init__(self, prefix):
        super().__init__(convert_charrefs=False)
        self.prefix = prefix
        self.out = []
        self.scopes = [set()]   # loop variables visible at each depth
        self.stack = []         # open tags, to close sc-for / sc-if correctly
        self.svg_depth = 0
        self.hover_rules = []

    # -- expressions -------------------------------------------------------
    def expr(self, src):
        src = src.strip()
        if src in ('true', 'false') or re.fullmatch(r'-?\d+(\.\d+)?', src):
            return src
        head = re.match(r'[A-Za-z_$][\w$]*', src)
        local = set().union(*self.scopes)
        if head and head.group(0) not in local:
            return 'v.' + src
        return src

    def value(self, raw):
        """An attribute/style value with bindings → JS expression source."""
        parts = BIND.split(raw)
        if len(parts) == 1:
            return json.dumps(raw)
        if len(parts) == 3 and parts[0] == '' and parts[2] == '':
            return self.expr(parts[1])
        tpl = ''
        for i, p in enumerate(parts):
            tpl += ('${' + self.expr(p) + '}') if i % 2 else p.replace('`', '\\`').replace('${', '\\${')
        return '`' + tpl + '`'

    def fix_css(self, css):
        for font, var in FONT_VARS.items():
            css = css.replace(font, f'var(--{self.prefix}-{var}),{font}')
        css = css.replace('font-family:Inter,', f'font-family:var(--{self.prefix}-body),Inter,')
        css = re.sub(r'\bpl-([a-z])', rf'{self.prefix}-\1', css)
        css = re.sub(r'\b(logoDrop|signSway)\b', lambda m: self.prefix + m.group(1)[0].upper() + m.group(1)[1:], css)
        return css

    def style_obj(self, style):
        items = []
        for decl in split_decls(self.fix_css(style)):
            prop, _, val = decl.partition(':')
            prop = prop.strip()
            key = json.dumps(prop) if prop.startswith('--') else camel(prop)
            items.append(f'{key}: {self.value(val.strip())}')
        return '{{ ' + ', '.join(items) + ' }}'

    # -- parser callbacks --------------------------------------------------
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'sc-for':
            lst = BIND.fullmatch(a['list'].strip()).group(1)
            var = a['as']
            self.out.append(f'{{({self.expr(lst)} || []).map(({var}, {var}_i) => (<React.Fragment key={{{var}_i}}>')
            self.scopes.append({var, var + '_i'})
            self.stack.append(tag)
            return
        if tag == 'sc-if':
            cond = BIND.fullmatch(a['value'].strip()).group(1)
            self.out.append(f'{{{self.expr(cond)} ? (<>')
            self.stack.append(tag)
            return
        if tag == 'svg':
            self.svg_depth += 1
        props = []
        class_names = []
        for name, val in attrs:
            val = '' if val is None else val
            if name.startswith('hint-'):
                continue
            if name == 'style':
                props.append('style=' + self.style_obj(val))
                continue
            if name == 'style-hover':
                cls = f'{self.prefix}-h{len(self.hover_rules)}'
                decls = '; '.join(d + ' !important' for d in split_decls(self.fix_css(val)))
                self.hover_rules.append(f'.{cls}:hover {{ {decls} }}')
                class_names.append(cls)
                continue
            if name.startswith(('data-', 'aria-')):
                jsx_name = name
            else:
                jsx_name = ATTR_MAP.get(name, camel(name) if '-' in name else name)
            expr = self.value(val)
            if expr.startswith('"') and '\\' not in expr:
                props.append(f'{jsx_name}={expr}')
            else:
                props.append(f'{jsx_name}={{{expr}}}')
        if class_names:
            props.append(f'className="{" ".join(class_names)}"')
        close = ' />' if tag in VOID else '>'
        self.out.append(f'<{tag}' + ''.join(' ' + p for p in props) + close)
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        open_tag = self.stack.pop()
        assert open_tag == tag, f'mismatched </{tag}> (open: {open_tag})'
        if tag == 'sc-for':
            self.scopes.pop()
            self.out.append('</React.Fragment>))}')
        elif tag == 'sc-if':
            self.out.append('</>) : null}')
        else:
            if tag == 'svg':
                self.svg_depth -= 1
            self.out.append(f'</{tag}>')

    def handle_data(self, data):
        if self.svg_depth:
            if data.strip():
                self.out.append(data.strip())
            return
        text = re.sub(r'\s+', ' ', data)
        if not text:
            return
        if text == ' ':
            self.out.append('{" "}')
            return
        lead = '{" "}' if text.startswith(' ') else ''
        trail = '{" "}' if text.endswith(' ') else ''
        body = text.strip()
        pieces = BIND.split(body)
        rendered = ''
        for i, p in enumerate(pieces):
            if i % 2:
                rendered += '{' + self.expr(p) + '}'
            else:
                rendered += p.replace('{', "{'{'}").replace('}', "{'}'}").replace('>', "{'>'}")
        self.out.append(lead + rendered + trail)

    def handle_entityref(self, name):
        self.out.append(f'&{name};')

    def handle_charref(self, name):
        self.out.append(f'&#{name};')

    def handle_comment(self, data):
        self.out.append('{/* ' + data.strip().replace('*/', '* /') + ' */}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('out_jsx')
    ap.add_argument('out_css')
    ap.add_argument('--name', default='DesignMarkup')
    ap.add_argument('--prefix', default='dc')
    args = ap.parse_args()

    html = open(args.src, encoding='utf-8').read()
    style = re.search(r'<helmet>.*?<style>(.*?)</style>.*?</helmet>', html, re.S).group(1)
    body = re.search(r'</helmet>(.*)</x-dc>', html, re.S).group(1)

    conv = Converter(args.prefix)
    conv.feed(body)
    conv.close()
    assert not conv.stack, f'unclosed tags: {conv.stack}'

    jsx = ''.join(conv.out).strip()
    with open(args.out_jsx, 'w', encoding='utf-8') as f:
        f.write('// Generated by tools/dc_to_jsx.py from a Claude Design file. Do not edit by hand;\n')
        f.write('// change the design (or the converter) and regenerate.\n')
        f.write("import React from 'react'\n\n")
        f.write(f'export default function {args.name}({{ v }}) {{\n  return (\n    <>\n{jsx}\n    </>\n  )\n}}\n')

    root = f'.{args.prefix}-root'
    css = conv.fix_css(style)
    css = re.sub(r'(?m)^html\{', 'html{', css)
    css = re.sub(r'(?m)^body\{', root + '{', css)
    css = re.sub(r'(?m)^a\{', root + ' a{', css)
    css = re.sub(r'(?m)^a:hover\{', root + ' a:hover{', css)
    css = re.sub(r'(?m)^\*\{', root + ' *{', css)
    css = re.sub(r'(?m)^::selection\{', root + ' ::selection{', css)
    # Designs render on browser defaults, but the host site's index.css styles h1-h6
    # (font, weight, colour, letter-spacing, line-height), sets Inter font features on
    # body, and Tailwind's preflight makes svgs block-level. Undo those inside the root.
    host_reset = (
        f'{root}{{font-feature-settings:normal}}\n'
        f'{root} :where(h1,h2,h3,h4,h5,h6){{font-family:inherit;font-weight:bold;color:inherit;letter-spacing:inherit;line-height:inherit}}\n'
        f'{root} :where(svg){{display:inline;vertical-align:baseline}}\n'
    )
    with open(args.out_css, 'w', encoding='utf-8') as f:
        f.write('/* Generated by tools/dc_to_jsx.py from a Claude Design file. */\n')
        f.write(css.strip() + '\n')
        f.write(host_reset)
        f.write('\n'.join(conv.hover_rules) + '\n')


if __name__ == '__main__':
    main()
