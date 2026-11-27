export const example = `x = 150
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
end`;
export const context = `HoodPocket SDK v0.1 — AI context
Studio: https://pocket.onchainhoodies.xyz
Generate a complete runnable main.lua for the CURRENT browser developer preview.

DISPLAY: 320 x 240 landscape; origin top-left; x=0..319, y=0..239. Integer coordinates and dimensions. Only 0 = lime #CCFF00, 1 = black #000000. Target 30 FPS, not guaranteed.
LIFECYCLE: top-level code runs once, optional init() runs once, optional update() then draw() run each tick with no arguments. Clear the screen in draw() unless intentionally retaining pixels. Do not draw in init() (frame commands are reset before the first tick). Return promptly; no blocking loops or sleep.
AVAILABLE API (exact names):
 screen.clear(color)
 screen.rect(x,y,w,h,color) — filled rectangle
 screen.pixel(x,y,color)
 sprite.draw(x,y) — one 20x20 sprite from Studio, draws only black (1) pixels, zero is transparent; no scaling or sprite ID. Sprite is blank by default; changes require RUN again. For standalone games draw artwork with rectangles/pixels instead.
 input.left(), input.right(), input.up(), input.down(), input.a(), input.b(), input.start() — booleans, true while held. Implement edge detection with previous state variables for single presses.
Keyboard: arrows / lowercase z=A / x=B / Enter=START. No SELECT.
Lua math, string, table basics available. Do not use io, os, debug, package, require, dofile, loadfile, load, fengari or js. No text/font, line, circle, sound, networking, touch, storage, timing or blockchain SDK yet. Implement any needed pixel digits or shapes using available primitives. No external assets unless the user explicitly draws the single sprite in Studio. No invented API calls. Keep draw commands well below 20,000 per frame. Use frame counters for approximate timing. Keep game state in memory. Physical ESP32 compatibility is not verified yet.
OUTPUT: one complete Lua code block ready to paste into main.lua. Include clear controls, game loop, score or progress if appropriate, game over and restart if appropriate. Explain controls briefly outside code. Do not return HTML, JS or firmware. Test with RUN; use STOP before editing; SAVE stores project locally; EXPORT .HOOD packages code and sprite.

REFERENCE EXAMPLE:
${example}`;
export const starter = `${context}\n\nGAME IDEA: [Describe your game here. Include genre, controls and win condition.]`;
