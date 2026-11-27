# HoodPocket Studio 0.1

Browser prototype using Next.js and Fengari (Lua 5.3 in JavaScript), isolated in a Web Worker with a timeout. Node.js 20+ recommended.

Run `npm install` then `npm run dev`. Open http://localhost:3000/studio. Run the demo, move with arrows, Z/X/Enter or on-screen controls. Edit Lua, draw a 20x20 sprite and use `sprite.draw(x,y)`. Save locally or export/import a ZIP-based .hood package.

Deploy: create a GitHub repository, push these files, import the repository into Vercel (Next.js preset), then add pocket.onchainhoodies.xyz in project Domains and follow Vercel's DNS instructions.

Prototype limitations: no hardware runtime yet, no shared WASM core, no audio/touchscreen SDK, no publishing backend. Worker isolation and timeout are preliminary, not a production security sandbox. Test on actual ESP32 before promising package compatibility. No build or browser tests performed in the generation environment.
