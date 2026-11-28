'use strict';

(() => {
  const spaces = {
    S01: {
      number: '01', name: '小柜', kicker: 'S01 · 小尺寸',
      title: ['小物件，', '也有专属位置。'],
      description: '为较小物品预留独立空间，让临时存放更有条理。具体可容纳物品，以最终柜格内尺寸为准。',
      points: ['独立柜门设计', '存取流程与使用计时', '柜门状态与异常提示']
    },
    M01: {
      number: '02', name: '中柜', kicker: 'M01 · 中尺寸',
      title: ['日常所需，', '从容安放。'],
      description: '在紧凑与宽裕之间，提供一个中等尺寸的存放选择。为不同的日常需要，留出独立而有序的空间。',
      points: ['中尺寸独立空间', '存取记录与历史查询', '温控功能不适用']
    },
    L01: {
      number: '03', name: '大柜', kicker: 'L01 · 大尺寸',
      title: ['多一点空间，', '多一种选择。'],
      description: '在三种尺寸类别中提供更大的空间选择。具体容量与承载能力，将在结构设计和实物验证后确定。',
      points: ['大尺寸空间设计', '独立存取与状态管理', '尺寸与承载能力待验证']
    },
    C01: {
      number: '04', name: '温控中柜', kicker: 'C01 · 中尺寸 / 温控探索',
      title: ['感知温度，', '看见控制的逻辑。'],
      description: '在中尺寸柜格中加入真实测温与制冷模拟，探索温度、控制判断与可见输出之间的联系。当前方案不具备实际冷藏能力。',
      points: ['温度探头真实采集设计', '实测与演示温度分别显示', 'LED 或可选风扇模拟制冷']
    }
  };

  const tabs = [...document.querySelectorAll('[data-space]')];
  const panel = document.querySelector('#space-panel');
  const visual = document.querySelector('.space-visual');

  function selectSpace(id, moveFocus = false) {
    const space = spaces[id];
    tabs.forEach(tab => {
      const selected = tab.dataset.space === id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) tab.focus();
    });
    panel.setAttribute('aria-labelledby', `tab-${id}`);
    panel.querySelector('.space-counter').textContent = `${space.number} / 04`;
    panel.querySelector('.space-kicker').textContent = space.kicker;
    const title = panel.querySelector('.space-title');
    title.replaceChildren(document.createTextNode(space.title[0]), document.createElement('br'), document.createTextNode(space.title[1]));
    panel.querySelector('.space-description').textContent = space.description;
    const points = space.points.map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    });
    panel.querySelector('.space-points').replaceChildren(...points);
    visual.dataset.selected = id;
    visual.querySelector('.cabinet').setAttribute('aria-label', `四柜格布局示意，当前突出${space.name} ${id}`);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectSpace(tab.dataset.space));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = tabs.length - 1;
      else return;
      event.preventDefault();
      selectSpace(tabs[target].dataset.space, true);
    });
  });

  const slider = document.querySelector('#temperature-slider');
  const thermometer = document.querySelector('.thermometer');
  const outputState = document.querySelector('#output-state');
  const temperatureValue = document.querySelector('#temp-value');
  const announcement = document.querySelector('#temperature-announcement');
  let cooling = false;

  function updateTemperature() {
    const temperature = Number(slider.value);
    const previous = cooling;
    cooling = nextCoolingState(cooling, temperature);
    temperatureValue.textContent = temperature.toFixed(1);
    thermometer.dataset.cooling = String(cooling);
    outputState.textContent = cooling ? '模拟输出已开启' : '模拟输出已关闭';
    slider.setAttribute('aria-valuetext', `${temperature.toFixed(1)} 摄氏度，${outputState.textContent}`);
    thermometer.querySelector('.ring-progress').style.strokeDashoffset = String(660 * (1 - temperature / 10));
    if (previous !== cooling) announcement.textContent = `${temperature.toFixed(1)} 摄氏度，${outputState.textContent}`;
  }
  slider.addEventListener('input', updateTemperature);
  document.querySelectorAll('[data-temperature]').forEach(button => {
    button.addEventListener('click', () => {
      slider.value = button.dataset.temperature;
      updateTemperature();
    });
  });
  updateTemperature();

})();
