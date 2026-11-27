-- HOODPONG V2 / HoodPocket SDK 0.5
local W,H=320,240
local WIN_SCORE=10
local player,opponent=95,95
local bx,by,vx,vy=160,120,3,2
local score,rival,high=0,0,0
local state,theme,sound='menu',0,true
local bg,fg=0,1
local serveDelay=0
local menuX,menuY,menuVX,menuVY=60,110,2,1
local newBest=false
local function applyTheme() bg=theme;fg=1-theme end
local function changeTheme() theme=1-theme;applyTheme();storage.set('theme',theme) end
local function sfx(name)
 if not sound then return end
 if name=='paddle' then audio.tone(440,45)
 elseif name=='opponent' then audio.tone(330,45)
 elseif name=='wall' then audio.tone(180,25)
 elseif name=='point' then audio.play({{660,65},{880,100}})
 elseif name=='lost' then audio.play({{330,80},{165,130}})
 elseif name=='select' then audio.tone(660,50)
 elseif name=='start' then audio.play({{262,80},{392,80},{523,150}})
 elseif name=='win' then audio.play({{523,100},{659,100},{784,100},{1047,300}})
 elseif name=='gameover' then audio.play({{440,150},{330,150},{220,350}}) end
end
local function centerText(text,y,color,scale)
 scale=scale or 1
 local width=screen.textSize(text,scale)
 screen.text(text,math.floor((W-width)/2),y,color,scale)
end
local function rightText(text,x,y,color,scale)
 scale=scale or 1
 local width=screen.textSize(text,scale)
 screen.text(text,x-width,y,color,scale)
end
function init()
 high=storage.get('highscore',0)
 theme=storage.get('theme',0)==1 and 1 or 0
 sound=storage.get('sound',true)
 applyTheme();audio.volume(45)
end
local function serve(dir)
 bx,by,vx=160,130,dir*3
 vy=math.random(0,1)==0 and 2 or -2
 serveDelay=25
end
local function startGame()
 player,opponent,score,rival=95,95,0,0
 newBest=false;state='playing';serve(1);sfx('start')
end
local function finishGame(won)
 state=won and 'win' or 'gameover';sfx(state)
end
local function playerPoint()
 score=score+1
 if score>high then high=score;newBest=true;storage.set('highscore',high) end
 if score>=WIN_SCORE then finishGame(true) else sfx('point');serve(-1) end
end
local function rivalPoint()
 rival=rival+1
 if rival>=WIN_SCORE then finishGame(false) else sfx('lost');serve(1) end
end
local function updateMenu()
 menuX,menuY=menuX+menuVX,menuY+menuVY
 if menuX<=28 or menuX>=292 then menuVX=-menuVX end
 if menuY<=92 or menuY>=124 then menuVY=-menuVY end
 if input.pressed('left') or input.pressed('right') then changeTheme();sfx('select') end
 if input.pressed('b') then sound=not sound;storage.set('sound',sound);if sound then sfx('select') else audio.stop() end end
 if input.pressed('a') or input.pressed('start') then startGame() end
end
local function updateGame()
 if input.pressed('start') then state='paused';sfx('select');return end
 if input.up() then player=player-4 end
 if input.down() then player=player+4 end
 player=math.max(24,math.min(198,player))
 if serveDelay>0 then serveDelay=serveDelay-1;return end
 local target=vx>0 and by-17 or 113
 local speed=1.5+math.min(score*.12,1.2)
 if target>opponent+3 then opponent=opponent+speed elseif target<opponent-3 then opponent=opponent-speed end
 opponent=math.max(24,math.min(198,opponent))
 local oldX=bx
 bx,by=bx+vx,by+vy
 if by<=24 then by=24;vy=math.abs(vy);sfx('wall') elseif by>=237 then by=237;vy=-math.abs(vy);sfx('wall') end
 if vx<0 and oldX>=15 and bx<=15 and by+2>=player and by-2<=player+34 then
  bx=15;vx=math.min(math.abs(vx)+.18,7);vy=math.max(-1,math.min(1,(by-player-17)/17))*4;sfx('paddle')
 end
 if vx>0 and oldX<=303 and bx>=303 and by+2>=opponent and by-2<=opponent+34 then
  bx=303;vx=-math.min(math.abs(vx)+.18,7);vy=math.max(-1,math.min(1,(by-opponent-17)/17))*4;sfx('opponent')
 end
 if bx< -2 then rivalPoint() elseif bx>322 then playerPoint() end
end
function update()
 if state=='menu' then updateMenu()
 elseif state=='playing' then updateGame()
 elseif state=='paused' then
  if input.pressed('start') or input.pressed('a') then state='playing';sfx('select') elseif input.pressed('b') then state='menu';audio.stop() end
 elseif state=='win' or state=='gameover' then
  if input.pressed('a') then startGame() elseif input.pressed('b') or input.pressed('start') then state='menu';audio.stop() end
 end
end
local function drawMenu()
 centerText('HOODPOCKET ORIGINALS',12,fg,1)
 screen.line(30,30,290,30,fg)
 centerText('HOODPONG',44,fg,5)
 screen.rect(20,92,5,34,fg);screen.rect(295,92,5,34,fg)
 screen.fillCircle(math.floor(menuX),math.floor(menuY),3,fg)
 screen.rect(60,139,200,28,fg);centerText('START GAME',146,bg,2)
 centerText('< '..(theme==1 and 'BLACK / GREEN' or 'GREEN / BLACK')..' >',181,fg,1)
 centerText('B: SOUND '..(sound and 'ON' or 'OFF'),196,fg,1)
 centerText('BEST: '..high,211,fg,1)
 screen.line(20,224,300,224,fg);centerText('HOOD IT.',231,fg,1)
end
local function drawGame()
 screen.text('HOODPONG',10,7,fg,1);rightText('BEST '..high,310,7,fg,1)
 centerText(tostring(score)..' : '..tostring(rival),5,fg,2)
 screen.line(0,22,319,22,fg)
 for y=28,238,12 do screen.rect(159,y,2,6,fg) end
 screen.rect(8,math.floor(player),5,34,fg);screen.rect(307,math.floor(opponent),5,34,fg)
 if serveDelay==0 or math.floor(serveDelay/4)%2==0 then screen.fillCircle(math.floor(bx),math.floor(by),2,fg) end
end
local function drawPause()
 screen.rect(65,75,190,100,bg);screen.rectOutline(65,75,190,100,fg)
 centerText('PAUSED',90,fg,3);centerText('A / START: RESUME',130,fg,1);centerText('B: MAIN MENU',150,fg,1)
end
local function drawResult()
 centerText(state=='win' and 'YOU WIN!' or 'GAME OVER',35,fg,4)
 centerText(tostring(score)..' : '..tostring(rival),90,fg,5)
 screen.line(45,140,275,140,fg)
 if newBest then screen.rect(60,150,200,24,fg);centerText('NEW HIGH SCORE!',158,bg,1) else centerText('BEST: '..high,158,fg,2) end
 centerText('A: PLAY AGAIN',195,fg,2);centerText('B: MAIN MENU',220,fg,1)
end
function draw()
 screen.clear(bg)
 if state=='menu' then drawMenu() elseif state=='playing' then drawGame() elseif state=='paused' then drawGame();drawPause() else drawResult() end
end
