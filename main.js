/**
 * 周易起名 - 主程序
 */

// 初始化表单选项
function initFormOptions() {
  console.log('initFormOptions 开始');

  const yearSelect = document.getElementById('year');
  const monthSelect = document.getElementById('month');
  const daySelect = document.getElementById('day');
  const hourSelect = document.getElementById('hour');

  console.log('yearSelect:', yearSelect, 'monthSelect:', monthSelect);
  console.log('daySelect:', daySelect, 'hourSelect:', hourSelect);

  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y >= 1940; y--) {
    const option = document.createElement('option');
    option.value = y;
    option.textContent = y + '年';
    yearSelect.appendChild(option);
  }

  // 月份：1-12
  for (let m = 1; m <= 12; m++) {
    const option = document.createElement('option');
    option.value = m;
    option.textContent = m + '月';
    monthSelect.appendChild(option);
  }

  // 日期：1-30（默认最大值，实际会根据农历动态调整）
  for (let d = 1; d <= 30; d++) {
    const option = document.createElement('option');
    option.value = d;
    option.textContent = d + '日';
    daySelect.appendChild(option);
  }

  // 时辰：子时-亥时
  const hourNames = ['子时(23-01)', '丑时(01-03)', '寅时(03-05)', '卯时(05-07)',
                     '辰时(07-09)', '巳时(09-11)', '午时(11-13)', '未时(13-15)',
                     '申时(15-17)', '酉时(17-19)', '戌时(19-21)', '亥时(21-23)'];
  for (let h = 0; h < 24; h += 2) {
    const idx = Math.floor(h / 2);
    const option = document.createElement('option');
    option.value = h;
    option.textContent = hourNames[idx];
    hourSelect.appendChild(option);
  }

  // 默认选择
  yearSelect.value = 1990;
  monthSelect.value = 1;
  daySelect.value = 1;
  hourSelect.value = 0;

  console.log('initFormOptions 完成，选项数量:', yearSelect.options.length, monthSelect.options.length, daySelect.options.length, hourSelect.options.length);

  // 初始化闰月选项
  updateLeapMonthOptions();
  updateDayOptions();
}

/**
 * 更新闰月选项
 */
function updateLeapMonthOptions() {
  const year = parseInt(document.getElementById('year').value);
  const leapMonthSelect = document.getElementById('leapMonth');

  leapMonthSelect.innerHTML = '<option value="">否</option>';

  const lunarInfo = window.BaZiCalculator.LUNAR_INFO[year];
  if (lunarInfo) {
    const leapMonth = (lunarInfo >> 12) & 0x0F;
    if (leapMonth > 0) {
      const months = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
      const opt = document.createElement('option');
      opt.value = 'leap_' + leapMonth;
      opt.textContent = '闰' + months[leapMonth - 1];
      leapMonthSelect.appendChild(opt);
    }
  }
}

/**
 * 更新日期选项（根据农历大小月）
 */
function updateDayOptions() {
  const year = parseInt(document.getElementById('year').value);
  const month = parseInt(document.getElementById('month').value);
  const daySelect = document.getElementById('day');
  const calendarType = document.getElementById('calendarType').value;
  const leapMonthValue = document.getElementById('leapMonth').value;

  daySelect.innerHTML = '';

  let maxDays = 30;

  if (calendarType === 'lunar') {
    const lunarInfo = window.BaZiCalculator.LUNAR_INFO[year];
    if (lunarInfo) {
      const leapMonth = (lunarInfo >> 12) & 0x0F;
      const isLeapMonth = leapMonthValue.startsWith('leap_') && leapMonth === month;

      if (isLeapMonth) {
        maxDays = ((lunarInfo >> 16) & 0x0F) === 15 ? 30 : 29;
      } else {
        maxDays = (lunarInfo >> (month - 1)) & 1 ? 30 : 29;
      }
    }
  }

  for (let d = 1; d <= maxDays; d++) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d + '日';
    daySelect.appendChild(opt);
  }
}

// 渲染八字
function renderBaZi(bazi, strength, yongShen, analysis, surnameInfo, names) {
  console.log('renderBaZi 被调用', {bazi, strength, yongShen, surnameInfo, names});

  try {
    // 八字主柱
    document.getElementById('yearZhu').textContent = bazi.year;
    document.getElementById('monthZhu').textContent = bazi.month;
    document.getElementById('dayZhu').textContent = bazi.day;
    document.getElementById('hourZhu').textContent = bazi.hour;

    // 日主信息
    const dayWuXing = window.BaZiCalculator.TIAN_GAN_WU_XING[bazi.dayGan];
    document.getElementById('dayMaster').textContent = bazi.dayGan;
    document.getElementById('dayWuXing').textContent = dayWuXing + ' (' + bazi.dayGan + '日主)';
    document.getElementById('strength').textContent = strength.level + ' (' + strength.advice + ')';

    // 十神信息
    const shiShenInfo = window.BaZiCalculator.getShiShenInfo(bazi);
    console.log('十神信息:', shiShenInfo);
    const shishenGrid = document.getElementById('shishenGrid');

    // 使用字符串拼接代替模板 literals
    var shishenHtml = '';
    for (var i = 0; i < shiShenInfo.length; i++) {
      var item = shiShenInfo[i];
      shishenHtml += '<div class="shishen-item">' +
        '<div class="name">' + item.name + '</div>' +
        '<div class="gan-zhi">' + item.gan + item.zhi + '</div>' +
        '<div class="shishen">' + (item.shiShen || '-') + '</div>' +
        '<div class="wu-xing">' + item.wuXing + '行</div>' +
      '</div>';
    }
    shishenGrid.innerHTML = shishenHtml;

    // 用神
    var yongShenGoodHtml = '';
    for (var i = 0; i < yongShen.yongShen.length; i++) {
      yongShenGoodHtml += '<span class="wu-xing-tag">' + yongShen.yongShen[i] + '</span>';
    }
    document.getElementById('yongShenGood').innerHTML = yongShenGoodHtml;

    var yongShenAvoidHtml = '';
    if (yongShen.avoidShen && yongShen.avoidShen.length > 0) {
      for (var i = 0; i < yongShen.avoidShen.length; i++) {
        yongShenAvoidHtml += '<span class="wu-xing-tag">' + yongShen.avoidShen[i] + '</span>';
      }
    } else {
      yongShenAvoidHtml = '<span class="wu-xing-tag">无明显忌神</span>';
    }
    document.getElementById('yongShenAvoid').innerHTML = yongShenAvoidHtml;

    // 姓氏分析
    var surnameAnalysisHtml =
      '<div class="surname-info-item">' +
        '<span class="label">姓氏</span>' +
        '<span class="value">' + surnameInfo.surname + '</span>' +
      '</div>' +
      '<div class="surname-info-item">' +
        '<span class="label">五行</span>' +
        '<span class="value">' + surnameInfo.wuXing + '行</span>' +
      '</div>' +
      '<div class="surname-info-item">' +
        '<span class="label">笔画</span>' +
        '<span class="value">' + surnameInfo.strokes + '画</span>' +
      '</div>' +
      '<div class="surname-info-item">' +
        '<span class="label">吉凶</span>' +
        '<span class="value">' + (surnameInfo.isGood ? '吉' : '凶') + '</span>' +
      '</div>' +
      '<div class="surname-desc">' + surnameInfo.description + '</div>';
    document.getElementById('surnameAnalysis').innerHTML = surnameAnalysisHtml;

    // 推荐名字（带姓氏和辈分）
    var namesHtml = '';
    for (var i = 0; i < names.length; i++) {
      var n = names[i];
      namesHtml += '<div class="name-card">' +
        '<div class="name-full">' + n.fullName + '</div>' +
        '<div class="name-info">' +
          '<div class="name-meaning">' + n.meaning + '</div>' +
          '<div class="name-wuxing">' + n.wuXing + '行 · ' + n.matchLevel + '</div>' +
        '</div>' +
        '<span class="name-match">' + n.matchLevel + '</span>' +
      '</div>';
    }
    document.getElementById('namesList').innerHTML = namesHtml;

    // 详细分析
    var analysisHtml =
      '<div class="analysis-item">' +
        '<h4>总体评述</h4>' +
        '<p>' + analysis.overall + '</p>' +
      '</div>' +
      '<div class="analysis-item">' +
        '<h4>事业方向</h4>' +
        '<p>' + analysis.career + '</p>' +
      '</div>' +
      '<div class="analysis-item">' +
        '<h4>财运分析</h4>' +
        '<p>' + analysis.wealth + '</p>' +
      '</div>' +
      '<div class="analysis-item">' +
        '<h4>健康提示</h4>' +
        '<p>' + analysis.health + '</p>' +
      '</div>';
    document.getElementById('analysisContent').innerHTML = analysisHtml;

    // 显示结果
    document.getElementById('resultSection').classList.remove('hidden');
    console.log('renderBaZi 完成');
  } catch (err) {
    console.error('renderBaZi 出错:', err);
  }
}

// 表单提交处理
function handleSubmit(e) {
  e.preventDefault();
  console.log('handleSubmit 开始');

  try {
    // 获取输入值
    const surnameInput = document.getElementById('surname');
    const generationInput = document.getElementById('generation');
    const givenNameInput = document.getElementById('givenName');
    const genderInput = document.getElementById('gender');
    const calendarTypeInput = document.getElementById('calendarType');
    const yearInput = document.getElementById('year');
    const monthInput = document.getElementById('month');
    const dayInput = document.getElementById('day');
    const hourInput = document.getElementById('hour');
    const leapMonthInput = document.getElementById('leapMonth');

    if (!surnameInput || !yearInput || !monthInput || !dayInput || !hourInput) {
      console.error('缺少必要的表单元素');
      alert('表单元素缺失，请刷新页面');
      return;
    }

    const surname = surnameInput.value.trim();
    const generation = generationInput ? generationInput.value.trim() : '';
    const givenName = givenNameInput ? givenNameInput.value.trim() : '';
    const gender = genderInput ? genderInput.value : '';
    const calendarType = calendarTypeInput ? calendarTypeInput.value : 'solar';
    const year = parseInt(yearInput.value);
    const month = parseInt(monthInput.value);
    const day = parseInt(dayInput.value);
    const hour = parseInt(hourInput.value);
    const leapMonthValue = leapMonthInput ? leapMonthInput.value : '';
    const isLeapMonth = leapMonthValue.startsWith('leap_');

    console.log('输入值:', {surname, generation, givenName, gender, calendarType, year, month, day, hour, isLeapMonth});

    if (!surname) {
      alert('请输入姓氏');
      return;
    }

    // 检查 BaZiCalculator 是否存在
    console.log('BaZiCalculator:', typeof window.BaZiCalculator);
    console.log('MingQuizApp:', typeof window.MingQuizApp);

    if (!window.BaZiCalculator) {
      alert('八字计算器未加载，请刷新页面');
      return;
    }

    // 计算八字
    console.log('开始计算八字...');
    const bazi = window.BaZiCalculator.getBaZi(year, month, day, hour, calendarType, isLeapMonth);
    console.log('八字计算完成:', bazi);

    if (!bazi || !bazi.year || !bazi.month || !bazi.day || !bazi.hour) {
      alert('八字计算失败，请检查输入的日期是否正确');
      return;
    }

    const strength = window.BaZiCalculator.analyzeStrength(bazi);
    console.log('强弱分析:', strength);

    const yongShen = window.BaZiCalculator.getYongShen(bazi, strength);
    console.log('用神:', yongShen);

    const analysis = window.MingQuizApp.analyzeBaZiDetailed(bazi, strength, yongShen);
    console.log('分析完成:', analysis);

    // 姓氏分析
    console.log('开始姓氏分析...');
    const surnameInfo = window.MingQuizApp.analyzeSurname(surname, generation, bazi, yongShen, gender);
    console.log('姓氏分析完成:', surnameInfo);

    // 推荐名字
    console.log('开始生成名字...');
    const names = window.MingQuizApp.generateNamesWithGeneration(surname, generation, bazi, yongShen, gender, 20);
    console.log('名字生成完成:', names.length, '个');

    // 渲染结果
    console.log('开始渲染...');
    renderBaZi(bazi, strength, yongShen, analysis, surnameInfo, names);
    console.log('渲染完成');
  } catch (err) {
    console.error('分析出错:', err);
    alert('分析失败: ' + err.message);
  }
}

// 事件监听 - 延迟初始化确保所有元素加载完成
window.addEventListener('load', function() {
  initFormOptions();

  const form = document.getElementById('birthForm');
  if (form) {
    form.addEventListener('submit', handleSubmit);
    console.log('表单事件已绑定');
  } else {
    console.error('未找到表单元素 birthForm');
  }

  // 监听年份变化
  const yearSelect = document.getElementById('year');
  if (yearSelect) {
    yearSelect.addEventListener('change', function() {
      updateLeapMonthOptions();
      updateDayOptions();
    });
  }

  // 监听历法类型变化
  const calendarTypeSelect = document.getElementById('calendarType');
  if (calendarTypeSelect) {
    calendarTypeSelect.addEventListener('change', function() {
      const isLunar = this.value === 'lunar';
      const leapMonthGroup = document.getElementById('leapMonthGroup');
      if (leapMonthGroup) {
        leapMonthGroup.style.display = isLunar ? '' : 'none';
      }
      updateDayOptions();
    });
  }

  // 监听月份变化
  const monthSelect = document.getElementById('month');
  if (monthSelect) {
    monthSelect.addEventListener('change', function() {
      updateDayOptions();
    });
  }

  // 监听闰月变化
  const leapMonthSelect = document.getElementById('leapMonth');
  if (leapMonthSelect) {
    leapMonthSelect.addEventListener('change', function() {
      updateDayOptions();
    });
  }
});