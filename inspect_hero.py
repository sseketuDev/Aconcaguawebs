from pathlib import Path
text = Path('aconcagua-webs.html').read_text(encoding='utf-8')
start = text.find('<nav id="navbar">')
end = text.find('<!-- QUÉ HACEMOS -->', start)
print('start', start, 'end', end)
print('---start---')
print(text[start:end])
print('---end---')