const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = {};
const sourcePath = path.join(__dirname, '../dist/js/thermostat.js');
if (fs.existsSync(sourcePath)) vm.runInNewContext(fs.readFileSync(sourcePath, 'utf8'), context);

test('升温达到 6 度才开启，降温达到 4 度才关闭', () => {
  assert.equal(typeof context.nextCoolingState, 'function', '需要提供温控判断函数');
  let cooling = false;
  for (const [temperature, expected] of [[5, false], [5.9, false], [6, true], [7, true], [5.9, true], [4.1, true], [4, false], [3, false], [5, false]]) {
    cooling = context.nextCoolingState(cooling, temperature);
    assert.equal(cooling, expected, `温度 ${temperature}°C 的输出不符合回差规则`);
  }
});

test('在回差区间保留此前的开启或关闭状态', () => {
  assert.equal(typeof context.nextCoolingState, 'function');
  for (const temperature of [4.01, 4.5, 5, 5.5, 5.99]) {
    assert.equal(context.nextCoolingState(true, temperature), true);
    assert.equal(context.nextCoolingState(false, temperature), false);
  }
});
