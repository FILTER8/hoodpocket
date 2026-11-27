local player, opponent, bx, by, vx, vy = 95,95,160,120,3,2
local score, rival = 0,0
local paused = false
local function serve(dir)
  bx,by,vx,vy=160,120,dir*3,2
end
function update()
  if input.pressed('start') then paused=not paused end
  if input.pressed('a') then score,rival=0,0; serve(1); paused=false end
  if paused then return end
  if input.up() then player=player-4 end
  if input.down() then player=player+4 end
  player=math.max(24,math.min(198,player))
  if by>opponent+19 then opponent=opponent+2 elseif by<opponent+15 then opponent=opponent-2 end
  opponent=math.max(24,math.min(198,opponent))
  bx,by=bx+vx,by+vy
  if by<=25 then by=25; vy=math.abs(vy) elseif by>=237 then by=237; vy=-math.abs(vy) end
  if vx<0 and bx<=15 and bx>=7 and by+2>=player and by<=player+34 then bx=15; vx=math.abs(vx) end
  if vx>0 and bx>=303 and bx<=313 and by+2>=opponent and by<=opponent+34 then bx=303; vx=-math.abs(vx) end
  if bx<0 then rival=rival+1; serve(1) elseif bx>319 then score=score+1; serve(-1) end
end
function draw()
  screen.clear(0)
  screen.text('HOODPONG',10,7,1)
  local label=tostring(score)..' : '..tostring(rival)
  local w=screen.textSize(label,1)
  screen.text(label,math.floor((320-w)/2),7,1)
  screen.line(0,20,319,20,1)
  for y=26,238,12 do screen.rect(159,y,2,6,1) end
  screen.rect(8,player,5,34,1)
  screen.rect(307,opponent,5,34,1)
  screen.fillCircle(bx,by,2,1)
  if paused then screen.rect(105,100,110,30,1); screen.text('PAUSED',122,110,0,2) end
end
