'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
export default function SiteNav(){
 const path=usePathname(),[status,setStatus]=useState('');
 const url='https://pocket.onchainhoodies.xyz'+(path==='/'?'':path);
 const link=(href,label)=><Link className={path===href?'active':''} href={href}>{label}</Link>;
 async function copy(){try{await navigator.clipboard.writeText(url);setStatus('Copied!')}catch{setStatus(url)}}
 function example(e,name){if(!window.confirm('Load example? Unsaved Studio code may be replaced.')){e.preventDefault();return}if(path==='/'||path==='/studio'){e.preventDefault();if(location.hash==='#'+name)window.dispatchEvent(new Event('hashchange'));else location.hash=name;}}
 return <aside className="hp-sidebar"><Link className="hp-brand" href="/"><img src="/hoodpocket.ico" width="32" height="32" alt=""/><span>HOODPOCKET<small>STUDIO V0.5</small></span></Link><div className="hp-links"><small>CREATE</small>{link('/','Studio')}{link('/bitmap','Bitmap Creator')}{link('/sound','Sound Creator')}{link('/lcd','LCD Studio')}{link('/docs/ai','Build with AI')}<small>SDK MODULES</small>{link('/docs/modules/graphics','Graphics')}{link('/docs/modules/typography','Typography')}{link('/docs/modules/input','Input')}{link('/docs/modules/audio','Audio')}{link('/docs/modules/storage','Storage')}{link('/docs/modules/time','Time')}<small>EXAMPLES</small><a href="/#hoodpong" onClick={e=>example(e,'hoodpong')}>HoodPong</a><a href="/#hello-world" onClick={e=>example(e,'hello-world')}>Hello World</a><a href="/#pixeltype" onClick={e=>example(e,'pixeltype')}>PixelType</a><small>RESOURCES</small>{link('/docs','Documentation')}<a href="https://github.com/FILTER8/hoodpocket">GitHub ↗</a><a href="https://onchainhoodies.xyz">OnChainHoodies ↗</a></div><div className="hp-share"><a href={'https://twitter.com/intent/tweet?text='+encodeURIComponent('HoodPocket — Create digitally. Play physically.')+'&url='+encodeURIComponent(url)} target="_blank" rel="noopener noreferrer">Share on X ↗</a><button onClick={copy}>Copy link</button><small role="status">{status}</small></div><div className="hp-bottom"><small>Create digitally.<br/>Play physically.</small></div></aside>
}
