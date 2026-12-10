"""Replace a deck's old inline pen with the shared Catalyze Ink module.

Usage:  py -3.12 -I swap-old-pen.py <path/to/slides/index.html> [--dry]
Keeps the deck's own navigation, blank-board, full-screen, hide-bar and help.
Removes: old ink/laser canvases, pen tool buttons, ink JS, ink hotkeys.
Adds:    <script src="../../_shared/ink/ink.js"></script> before </body>.
Fails loudly (no write) if any expected piece is missing.
"""
import re
import sys

NEW_JS_TAIL = r"""/* ---------- toolbar (pen tools now live in Catalyze Ink: _shared/ink/ink.js) ---------- */
function addBlank(){const s=document.createElement('section');s.className='slide blank';s.innerHTML='<p class="tag">Whiteboard</p>';slides[cur].after(s);refresh();go(cur+1,false)}
function fullscreen(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}
$('#bar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  ({addBlank,prev,next,home:()=>go(0,false),fs:fullscreen,hideBar:()=>$('#bar').classList.add('hide'),helpBtn:()=>$('#help').classList.toggle('on')})[b.id]?.();
  b.blur()});
$('#help').onclick=()=>$('#help').classList.remove('on');
document.addEventListener('pointerup',()=>{const a=document.activeElement;if(a&&a.tagName==='INPUT')a.blur()});
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  const k=e.key;
  if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();next()}
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();go(0,false)}
  else if(e.ctrlKey||e.metaKey||e.altKey)return;
  else if(k==='b'||k==='B')addBlank();
  else if(k==='f'||k==='F')fullscreen();else if(k==='h'||k==='H')$('#bar').classList.toggle('hide');
  else if(k==='?'||k==='/')$('#help').classList.toggle('on');else if(k==='Escape')$('#help').classList.remove('on');
});
"""

HELP_LINES = (
    '  <kbd>P</kbd> pen on/off &nbsp; <kbd>M</kbd> gold highlighter &nbsp; <kbd>E</kbd> eraser (or the pen\'s back end) &nbsp; <kbd>L</kbd> laser<br>\n'
    '  <kbd>1</kbd>–<kbd>5</kbd> navy, gold, red, black, white &nbsp; <kbd>[</kbd> <kbd>]</kbd> thinner / thicker<br>\n'
    '  <kbd>Ctrl</kbd>+<kbd>Z</kbd> undo (also text back to ink) &nbsp; <kbd>X</kbd> clear slide &nbsp; <kbd>B</kbd> new blank board<br>\n'
    '  Writing turns into neat text after a 1 s pause &nbsp; <kbd>C</kbd> convert now &nbsp; hold <kbd>Space</kbd> while writing = keep it as ink<br>\n'
)
HELP_NOTE = ('  <span style="color:var(--mute)">Only the pen writes; the mouse still clicks buttons, sliders and 3D models. '
             'Tap the pen on the left or right edge of the slide to go back or forward. '
             'Writing is saved per slide and comes back after a reload (Catalyze Ink).</span>')


def sub1(pattern, repl, text, name, flags=re.S):
    new, n = re.subn(pattern, repl, text, count=1, flags=flags)
    if n != 1:
        raise SystemExit(f'FAILED: could not find {name}')
    return new


def swap(html):
    if '_shared/ink/ink.js' in html:
        raise SystemExit('Already has Catalyze Ink')
    h = html
    h = sub1(r'#stage\.pen\{cursor:crosshair\}\n', '', h, 'pen cursor css')
    h = sub1(r'#ink,#laser\{[^\n]*\n#ink\{z-index:50\}#laser\{z-index:51\}\n', '', h, 'ink canvas css')
    h = sub1(r'<canvas id="ink"[^\n]*\n<canvas id="laser"[^\n]*\n', '', h, 'ink canvases')
    h = sub1(r'  <button data-t="cursor".*?<button id="clear"[^\n]*\n', '', h, 'pen tool buttons')
    h = sub1(r'  <kbd>P</kbd> pen &nbsp;.*?<kbd>B</kbd> new blank board<br>\n', HELP_LINES.replace('\\', '\\\\'), h, 'help hotkeys')
    h = sub1(r'  <span style="color:var\(--mute\)">Buttons(,| and) sliders.*?</span>', HELP_NOTE, h, 'help note')
    h = sub1(r'refresh\(\);renderInk\(\);', 'refresh();', h, 'renderInk call in go()')
    h = sub1(r'/\* ---------- ink ---------- \*/.*?\n\}\);\n(?=\n(?:if\(location\.hash\)|/\* ---------- main loop))',
             NEW_JS_TAIL.replace('\\', '\\\\'), h, 'ink + toolbar + keys JS')
    if re.search(r'function loop\(t\)\{drawLaser\(t\);requestAnimationFrame\(loop\)\}', h):
        h = sub1(r'/\* ---------- loop ---------- \*/\nfunction loop\(t\)\{drawLaser\(t\);requestAnimationFrame\(loop\)\}\nrequestAnimationFrame\(loop\);\n',
                 '', h, 'laser loop')
    else:  # the loop also runs the deck's own animations (TICK): keep it, drop only the laser
        h = sub1(r'(function loop\(t\)\{(?:(?!\nrequestAnimationFrame\(loop\);).)*?)\n?[ \t]*drawLaser\(t\);', r'\1', h, 'laser call in loop')
    h = sub1(r'</body>', '<script src="../../_shared/ink/ink.js"></script>\n</body>', h, '</body>')
    for bad in ('renderInk', 'drawLaser', "setTool(", 'COLORS[', '#ink'):
        if bad in h:
            raise SystemExit(f'FAILED: leftover reference {bad!r}')
    return h


if __name__ == '__main__':
    path = sys.argv[1]
    with open(path, encoding='utf-8', newline='') as f:
        src = f.read()
    crlf = '\r\n' in src
    out = swap(src.replace('\r\n', '\n'))
    if crlf:
        out = out.replace('\n', '\r\n')
    if '--dry' in sys.argv:
        print('OK (dry run)', len(src), '->', len(out))
    else:
        with open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(out)
        print('OK', path, len(src), '->', len(out))
