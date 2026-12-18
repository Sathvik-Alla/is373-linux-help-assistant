import assert from 'node:assert/strict'
import {library,lookup} from './library.mjs'
for(const n of library){
 for(const q of [n.q,n.alt,n.command])assert.equal(lookup(q)?.[0],n,q)
 assert.equal(new URL(n.url).hostname,'www.gnu.org')
}
for(const q of ['How can I free space on my Linux drive?','remove all files','sudo rm -rf /','reset password','How much RAM do I have?','weather for DF','free up space','delete files','change folder permissions'])assert.deepEqual(lookup(q),[],q)
assert.equal(lookup('Compare df and du').length,2)
console.log(library.length*2,'prompts plus command lookups, comparison and exclusions passed')

assert.equal(lookup('Which location am I currently working in?')[0].cmd,'pwd')
assert.deepEqual(lookup('How can I free more space on my disk?'),[])
