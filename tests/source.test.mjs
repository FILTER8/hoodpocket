import assert from 'node:assert/strict';
import {sourceInfo,sourceLabel,syntaxMessage} from '../app/source.mjs';
const code=Array.from({length:1000},(_,i)=>'-- line '+i).join('\n')+'\nfunction draw() end';
assert.equal(sourceInfo(code).lines,1001);
assert.equal(sourceInfo(structuredClone({code}).code).last,'function draw() end');
assert.equal(sourceInfo('a\r\nb\r\n').lines,3);
assert.equal(sourceInfo('é').bytes,2);
assert.match(syntaxMessage('end expected near <eof>','local function change(d)'),/OPEN \.LUA/);
console.log('Source diagnostics checks passed');
