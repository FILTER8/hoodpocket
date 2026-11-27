import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createGraphics} from '../app/graphics.mjs';
const font=JSON.parse(fs.readFileSync(new URL('../app/font.json',import.meta.url)));const g=createGraphics(font),at=(x,y)=>g.pixels[y*320+x];
g.clear(0);g.rect(-2,-2,4,4,1);assert.equal(at(0,0),1);assert.equal(at(2,2),0);g.line(0,0,5,5,1);assert.equal(at(5,5),1);g.circle(20,20,4,1);assert.equal(at(24,20),1);assert.equal(at(20,20),0);g.circle(20,20,4,1,true);assert.equal(at(20,20),1);g.rectOutline(30,30,5,5,1);assert.equal(at(34,34),1);assert.equal(at(32,32),0);g.bitmap(['10','01'],50,50,1,2);assert.equal(at(51,51),1);assert.equal(at(52,50),0);assert.equal(at(53,53),1);assert.deepEqual(g.measure('A l',1),[13,9]);g.text('A',70,70,1,2);assert.equal(at(72,70),1);g.text('g',100,70,1);assert.equal(at(102,78),1);g.invert();assert.equal(at(72,70),0);assert.equal(at(319,239),1);assert.throws(()=>g.bitmap(['x'],0,0,1));console.log('Graphics checks passed');
