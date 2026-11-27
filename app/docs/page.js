import Link from 'next/link';
import {example,context} from './sdk-context';
export const metadata={title:'SDK documentation'};
export default function Docs(){return <main className="hp-doc"><small>STUDIO V0.3 / SDK V0.2</small><h1>Small engine. Endless games.</h1><div className="hp-banner"><strong>Graphics & Input</strong><p>Official pixel font, game-specific bitmaps and precise input events. Browser developer preview; physical hardware compatibility is not yet verified.</p><Link href="/docs/ai">Build with AI →</Link></div><h2>Quick start</h2><ol><li>Open <Link href="/">Studio</Link> and paste Lua into main.lua.</li><li>Press RUN. Use arrows, Z, X and Enter or virtual controls.</li><li>STOP before editing; SAVE locally or EXPORT .HOOD.</li></ol><h2>SDK modules</h2><p><Link href="/docs/modules/graphics">Graphics</Link> · <Link href="/docs/modules/typography">Typography</Link> · <Link href="/docs/modules/input">Input</Link> · <Link href="/bitmap">Bitmap Creator</Link></p><h2>SDK reference</h2><pre>{context.split('REFERENCE EXAMPLE:')[0]}</pre><h2>Font and bitmap examples</h2><pre>{`function draw()
  screen.clear(0)
  screen.text("HoodPocket",10,10,1,2)
  screen.bitmap({"0110","1111","1001"},40,60,1,4)
  screen.circle(160,120,30,1)
end`}</pre><h2>HoodPong</h2><p>Up/down to move, START to pause, A to reset. Select HoodPong in the sidebar or copy the example below.</p><p><a href="/example.lua" download>Download Lua example</a> · <a href="/llms.txt">Plain-text AI specification</a></p><pre>{example}</pre><h2>Packages</h2><p>ZIP archive containing manifest.json, main.lua and sprite.json (400 row-major binary values). Legacy packages remain importable; the importer does not enforce manifest permissions.</p><Link href="/docs/ai">Copy the full AI context →</Link></main>}
