import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const script=readFileSync(new URL('index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
const {amount,summary}=new Function('const cash=n=>String(n);'+script.slice(script.indexOf('function amount'),script.indexOf('function calc'))+';return {amount,summary}')()
assert.equal(amount('59.000'),59000)
assert.equal(amount(''),0)
assert(Number.isNaN(amount('89k')))
assert(Number.isNaN(amount('1.02')))
assert.equal(summary([[129000,2],[59000,1]],25000,50000).diff,292000)
assert.equal(summary([[80000,1]],20000,100000).diff,0)
assert.equal(summary([[80000,1]],0,100000).diff,-20000)
assert.equal(summary([[0,1]],0,0),null)
assert.equal(summary([[1000,1000]],0,0),null)
console.log('9 checks passed')