import assert from 'node:assert/strict';
import {Calendar} from './src/index.mjs';
const diary = new Calendar();
diary.reserve('a','chair',100,200);
assert.equal(diary.available('chair',200,250),true);
// boundaries
assert.throws(()=>diary.reserve('b','chair',50,201),/conflict/);
assert.throws(()=>diary.reserve('a','room',100,200),/duplicate/);
assert.throws(()=>diary.available('chair',105,105),RangeError);
assert.equal(diary.available('room',100,200),true);
assert.equal(diary.cancel('a'),true);
assert.equal(diary.available('chair',100,200),true);
