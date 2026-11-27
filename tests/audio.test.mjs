import assert from 'node:assert/strict';
import {validateNotes,createAudio} from '../app/audio.mjs';
assert.equal(validateNotes([[440,100],[0,80]]),180);
for(const notes of [[],[[1,50]],[[440,0]],[[440,5001]],Array(7).fill([440,5000])])assert.throws(()=>validateNotes(notes));
const scheduled=[];let ctx;
const param=()=>({value:0,setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){}});
globalThis.AudioContext=class{constructor(){ctx=this;this.currentTime=0;this.destination={};this.sampleRate=8000}resume(){return Promise.resolve()}close(){return Promise.resolve()}createGain(){return {gain:param(),connect(){},disconnect(){}}}createOscillator(){return {frequency:param(),connect(){},disconnect(){},start(t){scheduled.push(t)},stop(){}}}createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)}}createBufferSource(){return this.createOscillator()}};
const a=createAudio();await a.unlock();a.play([[440,100],[0,50],[660,200]]);assert.equal(scheduled.length,2);assert.ok(Math.abs(scheduled[1]-.155)<1e-8);assert.ok(a.isPlaying());ctx.currentTime=.5;assert.equal(a.isPlaying(),false);a.play([[0,100]],true);assert.ok(a.isPlaying());a.stop();assert.equal(a.isPlaying(),false);a.dispose();console.log('Audio validation and mock scheduling checks passed');
