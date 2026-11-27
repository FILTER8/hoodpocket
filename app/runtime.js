import {lua,lauxlib,lualib,to_luastring} from 'fengari';
import {createGraphics} from './graphics.mjs';
import font from './font.json';
let L,keys={},pressed={},released={},pendingPress={},pendingRelease={},pixels=[];
const g=createGraphics(font),s=to_luastring,buttons=['left','right','up','down','a','b','start'];
function register(name,methods){lua.lua_newtable(L);for(const [k,fn] of Object.entries(methods)){lua.lua_pushcfunction(L,fn);lua.lua_setfield(L,-2,s(k))}lua.lua_setglobal(L,s(name))}
const n=i=>lauxlib.luaL_checkinteger(L,i), str=i=>lua.lua_tojsstring(L,i)??'', opt=(i,d)=>lua.lua_isnoneornil(L,i)?d:n(i);
const wrap=fn=>()=>{fn();return 0};const bool=v=>{lua.lua_pushboolean(L,!!v);return 1};
function call(name){lua.lua_getglobal(L,s(name));if(lua.lua_isfunction(L,-1)){if(lua.lua_pcall(L,0,0,0)!==lua.LUA_OK)throw Error(lua.lua_tojsstring(L,-1))}else lua.lua_pop(L,1)}
function fail(e){postMessage({error:String(e)});close()}
self.onmessage=({data})=>{if(data.type==='input'){for(const k of buttons){const v=!!data.keys[k];if(v&&!keys[k])pendingPress[k]=true;if(!v&&keys[k])pendingRelease[k]=true;keys[k]=v}return}if(data.type!=='run'||L)return;
try{pixels=data.pixels;L=lauxlib.luaL_newstate();lualib.luaL_openlibs(L);for(const k of ['io','os','debug','package','require','dofile','loadfile','load','fengari','js']){lua.lua_pushnil(L);lua.lua_setglobal(L,s(k))}
register('screen',{
 clear:wrap(()=>g.clear(n(1))),rect:wrap(()=>g.rect(n(1),n(2),n(3),n(4),n(5))),pixel:wrap(()=>g.pixel(n(1),n(2),n(3))),rectOutline:wrap(()=>g.rectOutline(n(1),n(2),n(3),n(4),n(5))),line:wrap(()=>g.line(n(1),n(2),n(3),n(4),n(5))),circle:wrap(()=>g.circle(n(1),n(2),n(3),n(4))),fillCircle:wrap(()=>g.circle(n(1),n(2),n(3),n(4),true)),text:wrap(()=>g.text(str(1),n(2),n(3),n(4),opt(5,1))),textSize:()=>{const [w,h]=g.measure(str(1),opt(2,1));lua.lua_pushinteger(L,w);lua.lua_pushinteger(L,h);return 2},invert:wrap(()=>g.invert()),bitmap:wrap(()=>{lauxlib.luaL_checktype(L,1,lua.LUA_TTABLE);const count=lua.lua_rawlen(L,1);if(count>240)throw Error('Bitmap too tall');const rows=[];for(let i=1;i<=count;i++){lua.lua_rawgeti(L,1,i);rows.push(str(-1));lua.lua_pop(L,1)}g.bitmap(rows,n(2),n(3),n(4),opt(5,1))})});
register('sprite',{draw:wrap(()=>{const x=n(1),y=n(2);pixels.forEach((p,i)=>{if(p)g.pixel(x+i%20,y+Math.floor(i/20),1)})})});
register('input',{...Object.fromEntries(buttons.map(k=>[k,()=>bool(keys[k])])),held:()=>bool(keys[str(1).toLowerCase()]),pressed:()=>bool(pressed[str(1).toLowerCase()]),released:()=>bool(released[str(1).toLowerCase()])});
if(lauxlib.luaL_dostring(L,s(data.code))!==lua.LUA_OK)throw Error(lua.lua_tojsstring(L,-1));call('init');g.clear(0);setInterval(()=>{try{g.resetBudget();pressed=pendingPress;released=pendingRelease;pendingPress={};pendingRelease={};call('update');call('draw');const buffer=g.pixels.slice();postMessage({buffer},[buffer.buffer])}catch(e){fail(e)}},1000/30)}catch(e){fail(e)}};
