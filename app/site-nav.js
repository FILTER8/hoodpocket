'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
export default function SiteNav(){
 const path=usePathname(); const [status,setStatus]=useState('');
 const url='https://pocket.onchainhoodies.xyz'+(path==='/'?'':path);
 async function copy(){try{await navigator.clipboard.writeText(url);setStatus('Copied!')}catch{setStatus('Copy manually: '+url)}}
 return <aside className="hp-sidebar"><Link className="hp-brand" href="/"><img src="/hoodpocket.ico" width="32" height="32" alt=""/><span>HOODPOCKET<small>DEVELOPER PREVIEW</small></span></Link><div className="hp-links"><Link className={path==='/'||path==='/studio'?'active':''} href="/">Studio</Link><Link className={path==='/docs'?'active':''} href="/docs">SDK / Docs</Link><Link className={path==='/docs/ai'?'active':''} href="/docs/ai">Build with AI</Link></div><div className="hp-share"><a href={'https://twitter.com/intent/tweet?text='+encodeURIComponent('HoodPocket — Create digitally. Play physically.')+'&url='+encodeURIComponent(url)} target="_blank" rel="noopener noreferrer">Share on X ↗</a><button onClick={copy}>Copy link</button><small role="status">{status}</small></div><div className="hp-bottom"><small>Create digitally.<br/>Play physically.</small><a href="https://onchainhoodies.xyz">OnChainHoodies ↗</a><a href="https://github.com/FILTER8/hoodpocket" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></aside>
}
