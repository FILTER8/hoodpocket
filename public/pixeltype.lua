-- PixelType V6 - Fine Sand / HoodPocket SDK 0.5
local font = {
["0"]={"01110","10001","10001","10001","10001","10001","01110"},
["1"]={"00100","01100","00100","00100","00100","00100","01110"},
["2"]={"11110","00001","00001","01110","10000","10000","01111"},
["3"]={"11110","00001","00001","11110","00001","00001","11110"},
["4"]={"00011","00101","01001","11111","00001","00001","00001"},
["5"]={"11111","10000","10000","11110","00001","00001","11110"},
["6"]={"01111","10000","10000","11110","10001","10001","01110"},
["7"]={"11111","00001","00001","00001","00001","00001","00001"},
["8"]={"01110","10001","10001","01110","10001","10001","01110"},
["9"]={"01110","10001","10001","01111","00001","00001","00001"},
["A"]={"01110","10001","11111","10001","10001","10001","10001"},
["B"]={"11110","10001","10001","11110","10001","10001","11110"},
["C"]={"01111","10000","10000","10000","10000","10000","01111"},
["D"]={"11110","10001","10001","10001","10001","10001","11110"},
["E"]={"11111","10000","10000","11111","10000","10000","11111"},
["F"]={"11111","10000","10000","11111","10000","10000","10000"},
["G"]={"01111","10000","10000","10111","10001","10001","01110"},
["H"]={"10001","10001","10001","11111","10001","10001","10001"},
["I"]={"11111","00100","00100","00100","00100","00100","11111"},
["J"]={"11111","00010","00010","00010","00010","00010","11110"},
["K"]={"10001","10010","10100","11000","10100","10010","10001"},
["L"]={"10000","10000","10000","10000","10000","10000","11111"},
["M"]={"10001","10001","11011","10101","10001","10001","10001"},
["N"]={"10001","10001","11001","10101","10011","10001","10001"},
["O"]={"01110","10001","10001","10001","10001","10001","01110"},
["P"]={"11110","10001","10001","11110","10000","10000","10000"},
["Q"]={"11111","10001","10001","10001","10001","10010","11101"},
["R"]={"11110","10001","10001","11110","10001","10001","10001"},
["S"]={"01111","10000","10000","11111","00001","00001","11111"},
["T"]={"11111","00100","00100","00100","00100","00100","00100"},
["U"]={"10001","10001","10001","10001","10001","10001","01110"},
["V"]={"10001","10001","10001","01010","01010","01010","00100"},
["W"]={"10101","10101","10101","10101","10101","10101","01010"},
["X"]={"10001","10001","01010","00100","01010","10001","10001"},
["Y"]={"10001","10001","01010","00100","00100","00100","00100"},
["Z"]={"11111","00001","00010","00100","01000","10000","11111"},
["a"]={"00000","00000","01110","00001","01111","10001","01111"},
["b"]={"1000","1000","1000","1110","1001","1001","1110"},
["c"]={"00000","00000","11111","10000","10000","10000","11111"},
["d"]={"00001","00001","01111","10001","10001","10001","01111"},
["e"]={"00000","00000","01110","10001","11111","10000","01111"},
["f"]={"00110","01001","01000","11110","01000","01000","01000"},
["g"]={"0000","0000","01111","10001","10001","01111","00001","10001","01110"},
["h"]={"10000","10000","11110","10001","10001","10001","10001"},
["i"]={"00","10","00","10","10","10","10"},
["j"]={"00000","00010","00000","00010","00010","00010","10010","01100"},
["k"]={"1000","1000","1001","1010","1100","1010","1001"},
["l"]={"1","1","1","1","1","1","1"},
["m"]={"00000","00000","01110","10101","10101","10101","10101"},
["n"]={"00000","00000","01111","10001","10001","10001","10001"},
["o"]={"00000","00000","01111","10001","10001","10001","01110"},
["p"]={"00000","00000","11110","10001","10001","11110","10000","10000","10000"},
["q"]={"00000","00000","01111","10001","10001","11111","00001","00001","00001"},
["r"]={"00000","00000","10111","11000","10000","10000","10000"},
["s"]={"00000","00000","01111","10000","11111","00001","11111"},
["t"]={"01000","01000","11111","01000","01000","01000","01111"},
["u"]={"00000","00000","10001","10001","10001","10001","01110"},
["v"]={"00000","00000","10001","10001","10001","01010","00100"},
["w"]={"00000","00000","10101","10101","10101","10101","01010"},
["x"]={"00000","00000","10001","01010","00100","01010","10001"},
["y"]={"00000","00000","10001","10001","10001","01111","00001","10001","01110"},
["z"]={"00000","00000","11111","00001","01110","10000","11111"},
[" "]={"000"},
[","]={"0","0","0","0","0","0","1","1"},
["."]={"0","0","0","0","0","0","1"},
["!"]={"1","1","1","1","1","0","1"},
["?"]={"01110","10001","00010","00100","00100","00000","00100"},
["&"]={"01100","10010","10100","01000","10101","10010","01101"},
["("]={"010","100","100","100","100","100","010"},
[")"]={"010","001","001","001","001","001","010"},
["'"]={"1","1"},
["+"]={"00000","00000","00100","01110","00100","00000","00000"},
["-"]={"00000","00000","00000","01110","00000","00000","00000"},
["_"]={"00000","00000","00000","00000","00000","00000","11111"},
["="]={"00000","00000","01110","00000","01110","00000","00000"},
["*"]={"00000","00000","01010","00100","01010","00000","00000"},
["/"]={"001","001","010","010","010","100","100"},
["\\"]={"100","100","010","010","010","001","001"},
["["]={"110","100","100","100","100","100","110"},
["]"]={"011","001","001","001","001","001","011"},
["<"]={"000","001","010","100","010","001","000"},
[">"]={"000","100","010","001","010","100","000"},
["$"]={"00100","01111","10100","11111","00101","11111","00100"},
["%"]={"10010","00010","00100","00100","00100","01000","01001"},
[":"]={"0","0","1","0","0","0","1"},
[";"]={"0","0","1","0","0","0","1","1"},
["\""]={"101","101"},
["#"]={"01010","01010","11111","01010","11111","01010","01010"},
["^"]={"01","101"},
["{"]={"001","010","010","100","010","010","001"},
["}"]={"100","010","010","001","010","010","100"},
["|"]={"1","1","1","1","1","1","1"},
["`"]={"1","01"},
["~"]={"00000","00000","00000","01010","10100","00000","00000"},
["@"]={"00000","01110","10001","10111","10101","10101","10110"},
}
local W,H=320,240
local text='HELLO WORLD'
local state,menu,theme='menu',1,0
local particles,columns={},{}
local frameRows={}
local cachedRows=nil
local age=0
local keyX,keyY=1,1
local keys={'ABCDEFGHIJ','KLMNOPQRST','UVWXYZ0123','456789.!?-' }
local function glyph(c) return font[c] or font['?'] end
local function width(s)
  local n=0
  for i=1,#s do
    local g=glyph(s:sub(i,i)); local w=0
    for _,r in ipairs(g) do w=math.max(w,#r) end
    n=n+w+2
  end
  return math.max(0,n-2)
end
local function layout()
  -- Find the largest integer scale with word wrapping, preserving all characters.
  for scale=34,1,-1 do
    local lines={}; local line=''
    for word in text:gmatch('%S+') do
      local candidate=line=='' and word or line..' '..word
      if width(candidate)*scale<=W then line=candidate
      else
        if line~='' then lines[#lines+1]=line end
        line=''
        for i=1,#word do
          local c=word:sub(i,i)
          if width(line..c)*scale>W then
            if line~='' then lines[#lines+1]=line end
            line=c
          else line=line..c end
        end
      end
    end
    if line~='' then lines[#lines+1]=line end
    if #lines>0 and (#lines*9-1)*scale<=H then return lines,scale end
  end
  return {'HELLO','WORLD'},4
end
local function build()
  particles={}
  local lines,s=layout()
  -- Every physical display pixel is a separate grain.
  local step=1
  cachedRows=nil
  local y0=math.floor((H-(#lines*9-1)*s)/2)
  for j,line in ipairs(lines) do
    local x=math.floor((W-width(line)*s)/2)
    for i=1,#line do
      local g=glyph(line:sub(i,i)); local gw=0
      for gy,r in ipairs(g) do
        gw=math.max(gw,#r)
        for gx=1,#r do if r:sub(gx,gx)=='1' then
          for dy=0,s-1,step do for dx=0,s-1,step do
            local px=x+(gx-1)*s+dx; local py=y0+(j-1)*9*s+(gy-1)*s+dy
            particles[#particles+1]={x=px,y=py,tx=px,ty=py,w=math.min(step,s-dx),h=math.min(step,s-dy),vx=0,vy=0}
          end end
        end end
      end
      x=x+(gw+2)*s
    end
  end
end
local function center(t,y,s,c)
  local w=screen.textSize(t,s); screen.text(t,math.floor((W-w)/2),y,c or 1-theme,s)
end
local function collapse()
  for x=0,W-1 do columns[x]=0 end
  for _,p in ipairs(particles) do p.vx=(p.x-160)*.018+(math.random()-.5)*3;p.vy=-math.random()*2;p.rest=false end
  cachedRows=nil;state='fall'; audio.tone(220,100)
end
local function assemble()
  for _,p in ipairs(particles) do p.sx=p.x;p.sy=p.y;p.delay=math.random(0,35) end
  cachedRows=nil;age=0;state='return';audio.tone(440,100)
end
local function save() storage.set('pixeltype_text',text);storage.set('pixeltype_theme',theme) end
local function invert() theme=1-theme;save() end
function init()
  text=storage.get('pixeltype_text','HELLO WORLD');if type(text)~='string' or not text:find('%S') then text='HELLO WORLD' end
  text=text:sub(1,48);theme=storage.get('pixeltype_theme',0)==1 and 1 or 0;audio.volume(30)
end
function update()
  if input.pressed('start') then state='menu';menu=1;return end
  if state=='menu' then
    if input.pressed('up') then menu=(menu+1)%3+1 end
    if input.pressed('down') then menu=menu%3+1 end
    if input.pressed('b') then invert() end
    if input.pressed('a') then
      if menu==1 then if not text:find('%S') then text='HELLO WORLD';save() end;build();state='hold'
      elseif menu==2 then state='edit';keyX=1;keyY=1
      else invert() end
    end
    return
  elseif state=='edit' then
    if input.pressed('up') then keyY=(keyY+3)%5+1 end
    if input.pressed('down') then keyY=keyY%5+1 end
    local max=keyY==5 and 3 or 10
    keyX=math.min(keyX,max)
    if input.pressed('left') then keyX=(keyX+max-2)%max+1 end
    if input.pressed('right') then keyX=keyX%max+1 end
    if input.pressed('b') then text=text:sub(1,-2);save() end
    if input.pressed('a') then
      if keyY==5 and keyX==3 then if not text:find('%S') then text='HELLO WORLD' end;save();state='menu'
      elseif keyY==5 and keyX==2 then text='';save()
      elseif #text<48 then text=text..(keyY==5 and ' ' or keys[keyY]:sub(keyX,keyX));save() end
    end
    return
  end
  if input.pressed('b') then invert() end
  if input.pressed('a') then if state=='hold' then collapse() elseif state=='pile' then assemble() end end
  if state=='fall' then
    local moving=0
    for _,p in ipairs(particles) do if not p.rest then
      p.vx=p.vx*.985;p.vy=math.min(8,p.vy+.25);p.x=p.x+p.vx;p.y=p.y+p.vy
      if p.x<0 then p.x=0;p.vx=-p.vx*.5 elseif p.x>W-p.w then p.x=W-p.w;p.vx=-p.vx*.5 end
      if p.y<0 then p.y=0;p.vy=math.abs(p.vy) end
      local x=math.floor(p.x+.5);local top=H
      for k=x,x+p.w-1 do top=math.min(top,H-columns[k]) end
      if p.y+p.h>=top and p.vy>=0 then
        local best=x
        -- Roll into nearby lower columns before settling.
        for dx=-3,3 do
          local k=x+dx
          if k>=0 and k<W and columns[k]+math.abs(dx)*0.45<columns[best] then best=k end
        end
        p.x=best;p.y=H-1-columns[best];p.rest=true
        columns[best]=columns[best]+1
      else moving=moving+1 end
    end end
    if moving==0 then state='pile' end
  elseif state=='return' then
    age=age+1;local done=true
    for _,p in ipairs(particles) do
      local t=math.max(0,math.min(1,(age-p.delay)/190));local e=t*t*(3-2*t)
      p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e
      if t<1 then done=false end
    end
    if done then state='hold' end
  end
end
function draw()
  local fg=1-theme;screen.clear(theme)
  if state=='menu' then
    center('HOODPOCKET ORIGINALS',15,1);center('PIXELTYPE',45,4)
    center('INTERACTIVE TYPOGRAPHY',86,1)
    for i,label in ipairs({'PLAY','EDIT TEXT','INVERT COLOURS'}) do
      local y=108+(i-1)*32
      if menu==i then screen.rect(24,y,272,27,fg);center(label,y+7,2,theme)
      else screen.rectOutline(24,y,272,27,fg);center(label,y+7,2,fg) end
    end
    center('UP / DOWN + A TO SELECT',222,1)
  elseif state=='edit' then
    center('EDIT TEXT',9,2);screen.rectOutline(8,31,304,42,fg)
    screen.text(text:sub(1,40),14,38,fg,1);screen.text(text:sub(41)..'_',14,50,fg,1)
    for row=1,5 do
      local n=row==5 and 3 or 10
      for col=1,n do
        local w=row==5 and 98 or 30;local x=10+(col-1)*w;local y=82+(row-1)*25
        local label=row==5 and ({'SPACE','CLEAR','DONE'})[col] or keys[row]:sub(col,col)
        local selected=keyX==col and keyY==row
        if selected then screen.rect(x,y,w-2,23,fg) else screen.rectOutline(x,y,w-2,23,fg) end
        local tw=screen.textSize(label,1);screen.text(label,x+math.floor((w-2-tw)/2),y+8,selected and theme or fg,1)
      end
    end
    center('A: TYPE  B: DELETE  START: MENU',223,1)
  else
    -- Batch the entire particle layer into a single SDK bitmap call.
    if not cachedRows then
      for y=1,H do
        local row=frameRows[y] or {};frameRows[y]=row
        for x=1,W do row[x]='0' end
      end
      for _,p in ipairs(particles) do
        local x,y=math.floor(p.x+.5)+1,math.floor(p.y+.5)+1
        if x>=1 and x<=W and y>=1 and y<=H then frameRows[y][x]='1' end
      end
      local rows={}
      for y=1,H do rows[y]=table.concat(frameRows[y]) end
      screen.bitmap(rows,0,0,fg,1)
      if state=='hold' or state=='pile' then cachedRows=rows end
    else screen.bitmap(cachedRows,0,0,fg,1) end
  end
end
