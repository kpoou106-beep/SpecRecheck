/* SPDX-License-Identifier: MIT */
// 可复现的回归示例。通过数不变，但出错的输入已经改变。
// 用 Node.js 在本地运行，无需其他文件或第三方依赖。
import assert from 'node:assert/strict'

const before = n => n > 20 ? '金' : n > 10 ? '银' : '铜'
const after  = n => n >= 20 ? '金' : n >= 10 ? '银' : '铜'
const fixed  = n => n >= 20 ? '金' : n > 10 ? '银' : '铜'

const cases = [
  [0, '铜', 'R1'], [10, '铜', 'R1'], [11, '银', 'R2'],
  [19, '银', 'R2'], [20, '金', 'R3'], [21, '金', 'R3']
]

const results = cases.map(([pages, expected, rule]) => {
  const oldValue = before(pages)
  const newValue = after(pages)
  const wasOK = oldValue === expected
  const isOK = newValue === expected
  const change = wasOK ? (isOK ? '保持正确' : '新增错误') : (isOK ? '已修复' : '未解决')
  return { pages, rule, expected, before: oldValue, after: newValue, change, fixed: fixed(pages) }
})
const headings = ["页数","规则","预期值","修改前","修改后","变化","修复后"]
const table = [headings, ...results.map(r => [r.pages, r.rule, r.expected, r.before, r.after, r.change, r.fixed])]
const width = s => String(s).replace(/\p{Script=Han}/gu, "  ").length
const widths = headings.map((_, i) => Math.max(...table.map(row => width(row[i]))))
for (const row of table) {
  console.log(row.map((value, i) => String(value) + " ".repeat(widths[i] - width(value))).join("  ").trimEnd())
}
const versions = { before: headings[3], after: headings[4], fixed: headings[6] }
const groups = [...new Set(results.map(r => r.rule))]
const score = k => [
  groups.filter(id => results.filter(r => r.rule === id).every(r => r[k] === r.expected)).length,
  results.filter(r => r[k] === r.expected).length
]
for (const k of ['before', 'after', 'fixed']) {
  const [rules, inputs] = score(k)
  console.log(versions[k], '需求', rules + '/' + groups.length, '输入', inputs + '/' + results.length)
}
assert.deepEqual(score('before'), [2, 5])
assert.deepEqual(score('after'), [2, 5])
assert.deepEqual(score('fixed'), [3, 6])
assert.deepEqual(results.filter(r => r.change === '新增错误').map(r => r.pages), [10])
assert.deepEqual(results.filter(r => r.change === '已修复').map(r => r.pages), [20])

// 将结果提供给离线示例生成器。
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
