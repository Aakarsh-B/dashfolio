"""Rebuild the CLAUDE block in js/data.js from the usage ledger's daily.csv.
Usage: python3 scripts/claude_usage.py <path to daily.csv>
Run by the weekly cleanup task right after it refreshes the Claude Usage Ledger.
Today is left out, since its count is still partial."""
import csv, datetime, re, sys, pathlib
src = sys.argv[1]; today = datetime.date.today().isoformat()
rows = [r for r in csv.DictReader(open(src)) if r['date'] < today]
days = [[r['date'], round(int(r['total']) / 1e6, 1), int(r['replies'])] for r in rows]
tok = sum(int(r['total']) for r in rows); rep = sum(d[2] for d in days)
best = cur = 0
for d in days:
    cur = cur + 1 if d[2] else 0; best = max(best, cur)
fmt = lambda s: datetime.date.fromisoformat(s).strftime('%-d %b')
tokens = f'{tok/1e9:.2f}B' if tok >= 1e9 else f'{tok/1e6:.0f}M'
start, end = days[0][0], days[-1][0]
block = (f"// Claude usage, from my Claude Code session logs (the \"Claude Usage Ledger\" dashboard, {fmt(start)} – {fmt(end)} {end[:4]}).\n"
         f"// Per day: [date, tokens in millions, replies]. Rebuilt by scripts/claude_usage.py each time the ledger refreshes.\n"
         "const CLAUDE = {from:'%s',to:'%s %s',tokens:'%s',replies:'%s',streak:%d,peak:%d,days:[%s]};"
         % (fmt(start), fmt(end), end[:4], tokens, f'{rep:,}', best, max(d[2] for d in days),
            ','.join(f"['{d[0]}',{d[1]},{d[2]}]" for d in days)))
p = pathlib.Path(__file__).resolve().parent.parent / 'js' / 'data.js'
s = p.read_text()
s2, n = re.subn(r"// Claude usage, from my Claude Code.*?\n// Per day:.*?\nconst CLAUDE = \{.*?\]\};", lambda m: block, s, flags=re.S)
if n != 1: sys.exit('CLAUDE block not found in js/data.js')
p.write_text(s2); print(f'CLAUDE: {fmt(start)} – {fmt(end)}, {tokens} tokens, {rep:,} replies, streak {best}')
