import {createStore,createClock} from './storage.mjs';
import {validateNotes} from './audio.mjs';
import {lua,lauxlib,lualib,to_luastring} from 'fengari';
import {createGraphics} from './graphics.mjs';
import font from './font.json';
let audioEnd=0,audioCount=0;
function audioSend(msg){if(++audioCount>16)throw Error("Audio command limit: 16 per tick");postMessage({audio:msg})}
function playAudio(notes,noise=false){const duration=validateNotes(notes);audioSend({op:"play",notes,noise});audioEnd=performance.now()+duration}
let store,clock,dirty=false;
let L,keys={},pressed={},released={},pendingPress={},pendingRelease={},pixels=[];
const g=createGraphics(font),s=to_luastring,buttons=['left','right','up','down','a','b','start'];
function register(name,methods){lua.lua_newtable(L);for(const [k,fn] of Object.entries(methods)){lua.lua_pushcfunction(L,fn);lua.lua_setfield(L,-2,s(k))}lua.lua_setglobal(L,s(name))}
const n=i=>lauxlib.luaL_checkinteger(L,i), str=i=>lua.lua_tojsstring(L,i)??'', opt=(i,d)=>lua.lua_isnoneornil(L,i)?d:n(i);
const wrap=fn=>()=>{fn();return 0};const bool=v=>{lua.lua_pushboolean(L,!!v);return 1};
function call(name){lua.lua_getglobal(L,s(name));if(lua.lua_isfunction(L,-1)){if(lua.lua_pcall(L,0,0,0)!==lua.LUA_OK)throw Error(lua.lua_tojsstring(L,-1))}else lua.lua_pop(L,1)}
function fail(e){postMessage({error:String(e)});close()}
self.onmessage=({data})=>{if(data.type==='input'){for(const k of buttons){const v=!!data.keys[k];if(v&&!keys[k])pendingPress[k]=true;if(!v&&keys[k])pendingRelease[k]=true;keys[k]=v}return}if(data.type!=='run'||L)return;
try{pixels=data.pixels;store=createStore(data.storage||{});clock=createClock();L=lauxlib.luaL_newstate();lualib.luaL_openlibs(L);for(const k of ['io','os','debug','package','require','dofile','loadfile','load','fengari','js']){lua.lua_pushnil(L);lua.lua_setglobal(L,s(k))}
register('screen',{
 clear:wrap(()=>g.clear(n(1))),rect:wrap(()=>g.rect(n(1),n(2),n(3),n(4),n(5))),pixel:wrap(()=>g.pixel(n(1),n(2),n(3))),rectOutline:wrap(()=>g.rectOutline(n(1),n(2),n(3),n(4),n(5))),line:wrap(()=>g.line(n(1),n(2),n(3),n(4),n(5))),circle:wrap(()=>g.circle(n(1),n(2),n(3),n(4))),fillCircle:wrap(()=>g.circle(n(1),n(2),n(3),n(4),true)),text:wrap(()=>g.text(str(1),n(2),n(3),n(4),opt(5,1))),textSize:()=>{const [w,h]=g.measure(str(1),opt(2,1));lua.lua_pushinteger(L,w);lua.lua_pushinteger(L,h);return 2},invert:wrap(()=>g.invert()),bitmap:wrap(()=>{lauxlib.luaL_checktype(L,1,lua.LUA_TTABLE);const count=lua.lua_rawlen(L,1);if(count>240)throw Error('Bitmap too tall');const rows=[];for(let i=1;i<=count;i++){lua.lua_rawgeti(L,1,i);rows.push(str(-1));lua.lua_pop(L,1)}g.bitmap(rows,n(2),n(3),n(4),opt(5,1))})});
register('sprite',{draw:wrap(()=>{const x=n(1),y=n(2);pixels.forEach((p,i)=>{if(p)g.pixel(x+i%20,y+Math.floor(i/20),1)})})});
register('input',{...Object.fromEntries(buttons.map(k=>[k,()=>bool(keys[k])])),held:()=>bool(keys[str(1).toLowerCase()]),pressed:()=>bool(pressed[str(1).toLowerCase()]),released:()=>bool(released[str(1).toLowerCase()])});
register('audio',{
 tone:wrap(()=>{const f=n(1);if(f===0)throw Error('Tone frequency must be 20–8000 Hz');playAudio([[f,n(2)]])}),
 noise:wrap(()=>playAudio([[0,n(1)]],true)),
 play:wrap(()=>{lauxlib.luaL_checktype(L,1,lua.LUA_TTABLE);const count=lua.lua_rawlen(L,1);if(count<1||count>64)throw Error('Expected 1–64 notes');const notes=[];for(let i=1;i<=count;i++){lua.lua_rawgeti(L,1,i);lauxlib.luaL_checktype(L,-1,lua.LUA_TTABLE);lua.lua_rawgeti(L,-1,1);const f=n(-1);lua.lua_pop(L,1);lua.lua_rawgeti(L,-1,2);const d=n(-1);lua.lua_pop(L,2);notes.push([f,d])}playAudio(notes)}),
 stop:wrap(()=>{audioSend({op:'stop'});audioEnd=0}),
 volume:wrap(()=>{const level=n(1);if(level<0||level>100)throw Error('Volume 0–100');audioSend({op:'volume',level})}),
 isPlaying:()=>bool(performance.now()<audioEnd)
});
const key=i=>{lauxlib.luaL_checktype(L,i,lua.LUA_TSTRING);return str(i)};
function value(i){switch(lua.lua_type(L,i)){case lua.LUA_TNUMBER:return lua.lua_tonumber(L,i);case lua.LUA_TBOOLEAN:return lua.lua_toboolean(L,i);case lua.LUA_TSTRING:return str(i);default:throw Error('Expected number, boolean or string')}}
function push(v){if(v===undefined||v===null)lua.lua_pushnil(L);else if(typeof v==='boolean')lua.lua_pushboolean(L,v);else if(typeof v==='number')lua.lua_pushnumber(L,v);else lua.lua_pushstring(L,s(v));return 1}
register('storage',{set:wrap(()=>{store.set(key(1),value(2));dirty=true}),get:()=>{const k=key(1);return store.has(k)?push(store.get(k)):lua.lua_isnoneornil(L,2)?push(null):push(value(2))},has:()=>bool(store.has(key(1))),remove:wrap(()=>{store.remove(key(1));dirty=true}),clear:wrap(()=>{store.clear();dirty=true})});
register('time',{now:()=>push(clock.now()),millis:()=>push(clock.millis()),delta:()=>push(clock.delta()),frame:()=>push(clock.frame()),date:()=>{lua.lua_newtable(L);for(const [k,v] of Object.entries(clock.date())){lua.lua_pushinteger(L,v);lua.lua_setfield(L,-2,s(k))}return 1}});
function flush(){if(dirty){postMessage({storage:store.snapshot()});dirty=false}}
if(lauxlib.luaL_dostring(L,s(data.code))!==lua.LUA_OK)throw Error(lua.lua_tojsstring(L,-1));call('init');flush();g.clear(0);setInterval(()=>{try{clock.tick();g.resetBudget();audioCount=0;pressed=pendingPress;released=pendingRelease;pendingPress={};pendingRelease={};call('update');call('draw');flush();const buffer=g.pixels.slice();postMessage({buffer},[buffer.buffer])}catch(e){fail(e)}},1000/30)}catch(e){fail(e)}};
