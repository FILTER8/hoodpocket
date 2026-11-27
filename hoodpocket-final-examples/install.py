from pathlib import Path
import json,re
root=Path.cwd(); assets=Path(__file__).resolve().parent
page=root/'app/page.js'; nav=root/'app/site-nav.js'; sdk=root/'app/docs/sdk-context.js'
files={p:p.read_text() for p in (page,nav,sdk)}
p,n,s=(files[x] for x in (page,nav,sdk))
pong=(assets/'hoodpong.lua').read_text(); pixel=(assets/'pixeltype.lua').read_text()
old="setCode(name==='hoodpong'?pong:`function draw()\\n  screen.clear(0)\\n  screen.text(\"HELLO WORLD\",20,100,1,3)\\nend`)"
# Accept the optional earlier examples installer as well as clean V0.5.
prior="setCode(name==='hoodpong'?pong:name==='hoodrun'?hoodrun:helloParticles)"
new="setCode(name==='hoodpong'?pong:name==='pixeltype'?pixelType:`function draw()\\n  screen.clear(0)\\n  screen.text(\"HELLO WORLD\",20,100,1,3)\\nend`)"
if new not in p:
 if old in p: p=p.replace(old,new,1)
 elif prior in p: p=p.replace(prior,new,1)
 else: raise SystemExit('Unknown example loader; no files changed.')
 p=p.replace("name==='hoodpong'||name==='hello-world'||name==='hoodrun'","name==='hoodpong'||name==='hello-world'||name==='pixeltype'") if "name==='hoodpong'||name==='hello-world'||name==='hoodrun'" in p else p.replace("name==='hoodpong'||name==='hello-world'","name==='hoodpong'||name==='hello-world'||name==='pixeltype'",1)
 p=p.replace("import {hoodrun,helloParticles} from './game-examples';\n",'')
 p=p.replace("import {example as pong} from './docs/sdk-context';","import {example as pong} from './docs/sdk-context';\nimport {pixelType} from './pixeltype-example';",1)
if "import {pixelType}" not in p or "name==='pixeltype'" not in p: raise SystemExit('Example wiring missing; no files changed.')
n=n.replace('<a href="/#hoodrun" onClick={e=>example(e,\'hoodrun\')}>HoodRun</a>','')
anchor='<a href="/#hello-world" onClick={e=>example(e,\'hello-world\')}>Hello World</a>'
link='<a href="/#pixeltype" onClick={e=>example(e,\'pixeltype\')}>PixelType</a>'
if link not in n:
 if anchor not in n: raise SystemExit('Unknown sidebar; no files changed.')
 n=n.replace(anchor,anchor+link,1)
m=re.search(r'^export const example = ("(?:[^"\\]|\\.)*");$',s,re.M)
if not m: raise SystemExit('Unknown SDK example; no files changed.')
oldpong=json.loads(m.group(1));s=s[:m.start(1)]+json.dumps(pong)+s[m.end(1):]
m=re.search(r'^export const context = ("(?:[^"\\]|\\.)*");$',s,re.M)
if not m: raise SystemExit('Unknown SDK context; no files changed.')
context=json.loads(m.group(1))
if oldpong.rstrip() not in context: raise SystemExit('Reference missing from context; no files changed.')
context=context.replace(oldpong.rstrip(),pong.rstrip(),1)
s=s[:m.start(1)]+json.dumps(context)+s[m.end(1):]
updates={page:p,nav:n,sdk:s,root/'app/pixeltype-example.js':'export const pixelType = '+json.dumps(pixel)+';\n',root/'public/example.lua':pong,root/'public/pixeltype.lua':pixel}
llms=root/'public/llms.txt'
if llms.exists(): updates[llms]=llms.read_text().replace(oldpong.rstrip(),pong.rstrip())
for path,data in updates.items(): path.write_text(data)
print('Installed PixelType and HoodPong V2. Runtime and route files untouched.')
