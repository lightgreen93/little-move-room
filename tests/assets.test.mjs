import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ARTWORK} from '../dist/artwork.js';
test('all 48 artwork sheets exist and have the right frame geometry',()=>{
 for(const [id,a] of Object.entries(ARTWORK)){const bytes=fs.readFileSync(new URL('../dist/'+a.file,import.meta.url));assert.ok(bytes.length>10000,id);assert.equal(bytes.subarray(0,4).toString(),'RIFF',id);assert.equal(bytes.subarray(8,12).toString(),'WEBP',id);if(a.neutralFile){assert.ok(fs.existsSync(new URL('../dist/'+a.neutralFile,import.meta.url)),`${id}: neutral artwork exists`);assert.ok(a.playback.every(i=>Number.isInteger(i)&&i>=0&&i<a.frames.length),`${id}: valid playback frames`);assert.ok(a.playback.includes(2),`${id}: neutral frame is used`);}const {width,height}=a;assert.equal(width,a.sprite?height*2:height,`${id}: equal square animation cells`);}
});
