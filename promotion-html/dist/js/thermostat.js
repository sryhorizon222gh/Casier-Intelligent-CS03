'use strict';

// 演示用回差：中间区间保留此前的输出，避免频繁切换。
function nextCoolingState(previous, temperature) {
  if (temperature >= 6) return true;
  if (temperature <= 4) return false;
  return previous;
}
