import test from "node:test"
import assert from "node:assert/strict"
import {solve} from './model.mjs'
test('context drives rating',()=>{
 const examples='5 | roof rain\n0 | career promotion'
 assert.equal(solve('glass ceiling','rain glass ceiling',examples).value,5)
 assert.equal(solve('glass ceiling','glass ceiling career',examples).value,0)
 assert.equal(solve('glass ceiling','glass ceiling',examples).value,null)
})
