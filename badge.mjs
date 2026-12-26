// A reproducible example of a regression hidden by an unchanged score.
// Run locally with Node.js. No external packages or files are needed.
import assert from 'node:assert/strict'

const before = n => n > 20 ? '금' : n > 10 ? '은' : '동'
const after  = n => n >= 20 ? '금' : n >= 10 ? '은' : '동'
const fixed  = n => n >= 20 ? '금' : n > 10 ? '은' : '동'

const cases = [
  [0, '동', 'R1'], [10, '동', 'R1'], [11, '은', 'R2'],
  [19, '은', 'R2'], [20, '금', 'R3'], [21, '금', 'R3']
]

const results = cases.map(([pages, expected, rule]) => {
  const oldValue = before(pages)
  const newValue = after(pages)
  const wasOK = oldValue === expected
  const isOK = newValue === expected
  const change = wasOK ? (isOK ? '유지' : '새 오류') : (isOK ? '해결' : '미해결')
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
  console.log(k, '조건', rules + '/' + groups.length, '입력', inputs + '/' + results.length)
}
assert.deepEqual(score('before'), [2, 5])
assert.deepEqual(score('after'), [2, 5])
assert.deepEqual(score('fixed'), [3, 6])
assert.deepEqual(results.filter(r => r.change === '새 오류').map(r => r.pages), [10])
assert.deepEqual(results.filter(r => r.change === '해결').map(r => r.pages), [20])
