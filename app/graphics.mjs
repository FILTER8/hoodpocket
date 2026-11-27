export function createGraphics(font){
 const width=320,height=240, pixels=new Uint8Array(width*height);
 const integer=(v)=>{if(!Number.isSafeInteger(v)||Math.abs(v)>32768)throw Error('Integer argument out of range');return v};
 const ink=c=>{if(c!==0&&c!==1)throw Error('Color must be 0 or 1');return c};
 const scale=s=>{if(!Number.isInteger(s)||s<1||s>16)throw Error('Scale must be 1..16');return s};
 let budget=0; const work=n=>{budget+=n;if(budget>2000000)throw Error('Drawing work limit')};
 function pixel(x,y,c){integer(x);integer(y);ink(c);work(1);if(x>=0&&x<width&&y>=0&&y<height)pixels[y*width+x]=c}
 function rect(x,y,w,h,c){[x,y,w,h].forEach(integer);ink(c);if(w<=0||h<=0)return;const a=Math.max(0,x),b=Math.min(width,x+w),t=Math.max(0,y),d=Math.min(height,y+h);if(a>=b||t>=d)return;work((b-a)*(d-t));for(let j=t;j<d;j++)pixels.fill(c,j*width+a,j*width+b)}
 function line(x,y,x2,y2,c){[x,y,x2,y2].forEach(integer);ink(c);let dx=Math.abs(x2-x),dy=-Math.abs(y2-y),sx=x<x2?1:-1,sy=y<y2?1:-1,e=dx+dy;while(true){pixel(x,y,c);if(x===x2&&y===y2)break;let q=2*e;if(q>=dy){e+=dy;x+=sx}if(q<=dx){e+=dx;y+=sy}}}
 function circle(x,y,r,c,filled=false){[x,y,r].forEach(integer);ink(c);if(r<0||r>320)throw Error('Radius must be 0..320');let a=r,b=0,e=1-r;while(a>=b){if(filled){rect(x-a,y+b,2*a+1,1,c);rect(x-a,y-b,2*a+1,1,c);rect(x-b,y+a,2*b+1,1,c);rect(x-b,y-a,2*b+1,1,c)}else for(const [u,v] of [[a,b],[b,a],[-a,b],[-b,a],[a,-b],[b,-a],[-a,-b],[-b,-a]])pixel(x+u,y+v,c);b++;if(e<0)e+=2*b+1;else{a--;e+=2*(b-a)+1}}}
 function glyph(ch){return Object.hasOwn(font.characters,ch)?font.characters[ch]:font.fallback}
 function measure(text,s=1){scale(s);if(text.length>2048)throw Error('Text too long');let w=0;for(const row of text.split('\n')){let n=0;for(const ch of row)n+=Math.max(...glyph(ch).map(r=>r.length))+font.characterSpacing;w=Math.max(w,Math.max(0,n-font.characterSpacing)*s)}return [w,text.split('\n').length*font.lineHeight*s]}
 function text(str,x,y,c,s=1){measure(str,s);integer(x);integer(y);ink(c);let start=x;for(const ch of str){if(ch==='\n'){x=start;y+=font.lineHeight*s;continue}const g=glyph(ch);g.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='x')rect(x+i*s,y+j*s,s,s,c)});x+=(Math.max(...g.map(r=>r.length))+font.characterSpacing)*s}}
 function bitmap(rows,x,y,c,s=1){integer(x);integer(y);ink(c);scale(s);if(rows.length>240)throw Error('Bitmap too tall');for(const row of rows)if(typeof row!=='string'||row.length>320||!/^[01]*$/.test(row))throw Error('Bitmap rows must contain 0 and 1 only');rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='1')rect(x+i*s,y+j*s,s,s,c)})}
 return {pixels,resetBudget:()=>{budget=0},clear:c=>{ink(c);work(pixels.length);pixels.fill(c)},pixel,rect,line,circle,rectOutline:(x,y,w,h,c)=>{if(w<=0||h<=0)return;rect(x,y,w,1,c);rect(x,y+h-1,w,1,c);rect(x,y,1,h,c);rect(x+w-1,y,1,h,c)},text,measure,bitmap,invert:()=>{work(pixels.length);for(let i=0;i<pixels.length;i++)pixels[i]^=1}};
}
