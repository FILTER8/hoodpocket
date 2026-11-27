import './style.css';
import './shell.css';
import SiteNav from './site-nav';
const title = 'HoodPocket — Create digitally. Play physically.';
const description = 'Build 1-bit Lua games in your browser. An OnChainHoodies project bringing digital creativity to physical hardware.';
export const metadata = {
  metadataBase: new URL('https://pocket.onchainhoodies.xyz'),
  title: { default: title, template: '%s | HoodPocket' },
  description,
  applicationName: 'HoodPocket',
  openGraph: { title, description, url: '/', siteName: 'HoodPocket', type: 'website', images: [{ url: '/og/hoodpocket-share.jpg', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/hoodpocket-share.jpg'] },
};
export default function Layout({children}) {
  return <html lang="en"><body><SiteNav/><div className="hp-content">{children}</div></body></html>;
}
