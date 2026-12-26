/* SPDX-License-Identifier: MIT */
// A reproducible example of a regression hidden by an unchanged score.
// Run locally with Node.js. No external packages or files are needed.
import assert from 'node:assert/strict'

const before = n => n > 20 ? 'Gold' : n > 10 ? 'Silver' : 'Bronze'
const after  = n => n >= 20 ? 'Gold' : n >= 10 ? 'Silver' : 'Bronze'
const fixed  = n => n >= 20 ? 'Gold' : n > 10 ? 'Silver' : 'Bronze'

const cases = [
  [0, 'Bronze', 'R1'], [10, 'Bronze', 'R1'], [11, 'Silver', 'R2'],
  [19, 'Silver', 'R2'], [20, 'Gold', 'R3'], [21, 'Gold', 'R3']
]

const results = cases.map(([pages, expected, rule]) => {
  const oldValue = before(pages)
  const newValue = after(pages)
  const wasOK = oldValue === expected
  const isOK = newValue === expected
  const change = wasOK ? (isOK ? 'Preserved' : 'New regression') : (isOK ? 'Fixed' : 'Unresolved')
  return { pages, rule, expected, before: oldValue, after: newValue, change, fixed: fixed(pages) }
})
console.table(results)
const groups = [...new Set(results.map(r => r.rule))]
const score = k => [
  groups.filter(id => results.filter(r => r.rule === id).every(r => r[k] === r.expected)).length,
  results.filter(r => r[k] === r.expected).length
]
for (const k of ['before', 'after', 'fixed']) {
  const [rules, inputs] = score(k)
  console.log(k, 'requirements', rules + '/' + groups.length, 'inputs', inputs + '/' + results.length)
}
assert.deepEqual(score('before'), [2, 5])
assert.deepEqual(score('after'), [2, 5])
assert.deepEqual(score('fixed'), [3, 6])
assert.deepEqual(results.filter(r => r.change === 'New regression').map(r => r.pages), [10])
assert.deepEqual(results.filter(r => r.change === 'Fixed').map(r => r.pages), [20])

// Shared with the offline example generator.
export {results}

/*
MIT License

Copyright (c) 2026 kpoou106-beep

Permission is hereby granted, free of charge, to any person obtaining a copy of this software
and associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
