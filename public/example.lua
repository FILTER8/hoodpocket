x = 150
y = 110
prevA = false
inverted = false
function update()
  if input.left() then x = x - 2 end
  if input.right() then x = x + 2 end
  if input.up() then y = y - 2 end
  if input.down() then y = y + 2 end
  x = math.max(0, math.min(300, x))
  y = math.max(0, math.min(220, y))
  local a = input.a()
  if a and not prevA then inverted = not inverted end
  prevA = a
  if input.start() then x = 150; y = 110 end
end
function draw()
  local bg = inverted and 1 or 0
  local fg = 1 - bg
  screen.clear(bg)
  screen.rect(x, y, 20, 20, fg)
  screen.rect(x+4, y+4, 12, 8, bg)
  screen.pixel(x+6, y+6, fg)
  screen.pixel(x+13, y+6, fg)
end
