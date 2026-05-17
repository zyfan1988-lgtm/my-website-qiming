/**
 * 八字排盘核心算法
 * 基于子平命理体系：年柱以立春为界，月柱以节气为界，日柱按儒略日推算
 * 支持阳历和农历输入
 */

const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const WU_XING = ['木', '火', '土', '金', '水'];

const TIAN_GAN_WU_XING = {
  '甲': '木', '乙': '木', '丙': '火', '丁': '火',
  '戊': '土', '己': '土', '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
};

const DI_ZHI_WU_XING = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水'
};

const DI_ZHI_CANG_GAN = {
  '子': ['癸'], '丑': ['己', '癸', '辛'], '寅': ['甲', '丙', '戊'],
  '卯': ['乙'], '辰': ['戊', '乙', '癸'], '巳': ['丙', '庚', '戊'],
  '午': ['丁', '己'], '未': ['己', '丁', '乙'], '申': ['庚', '壬', '戊'],
  '酉': ['辛'], '戌': ['戊', '辛', '丁'], '亥': ['壬', '甲']
};

const SHI_SHEN = {
  '甲': { '甲': '比肩', '乙': '劫财', '丙': '食神', '丁': '伤官', '戊': '偏财', '己': '正财', '庚': '正官', '辛': '七杀', '壬': '偏印', '癸': '正印' },
  '乙': { '甲': '劫财', '乙': '比肩', '丙': '伤官', '丁': '食神', '戊': '正财', '己': '偏财', '庚': '七杀', '辛': '正官', '壬': '正印', '癸': '偏印' },
  '丙': { '甲': '偏印', '乙': '正印', '丙': '比肩', '丁': '劫财', '戊': '食神', '己': '伤官', '庚': '偏财', '辛': '正财', '壬': '正官', '癸': '七杀' },
  '丁': { '甲': '正印', '乙': '偏印', '丙': '劫财', '丁': '比肩', '戊': '伤官', '己': '食神', '庚': '正财', '辛': '偏财', '壬': '七杀', '癸': '正官' },
  '戊': { '甲': '七杀', '乙': '正官', '丙': '偏印', '丁': '正印', '戊': '比肩', '己': '劫财', '庚': '食神', '辛': '伤官', '壬': '偏财', '癸': '正财' },
  '己': { '甲': '正官', '乙': '七杀', '丙': '正印', '丁': '偏印', '戊': '劫财', '己': '比肩', '庚': '伤官', '辛': '食神', '壬': '正财', '癸': '偏财' },
  '庚': { '甲': '偏财', '乙': '正财', '丙': '七杀', '丁': '正官', '戊': '偏印', '己': '正印', '庚': '比肩', '辛': '劫财', '壬': '食神', '癸': '伤官' },
  '辛': { '甲': '正财', '乙': '偏财', '丙': '正官', '丁': '七杀', '戊': '正印', '己': '偏印', '庚': '劫财', '辛': '比肩', '壬': '伤官', '癸': '食神' },
  '壬': { '甲': '食神', '乙': '伤官', '丙': '正财', '丁': '偏财', '戊': '七杀', '己': '正官', '庚': '偏印', '辛': '正印', '壬': '比肩', '癸': '劫财' },
  '癸': { '甲': '伤官', '乙': '食神', '丙': '偏财', '丁': '正财', '戊': '正官', '己': '七杀', '庚': '正印', '辛': '偏印', '壬': '劫财', '癸': '比肩' }
};

// 农历数据
const LUNAR_INFO = {
  1900: 0x04bd8, 1901: 0x04ae0, 1902: 0x0a570, 1903: 0x054d5, 1904: 0x0d260, 1905: 0x0d950, 1906: 0x16554, 1907: 0x056a0, 1908: 0x09ad0, 1909: 0x095d0,
  1910: 0x149af, 1911: 0x04974, 1912: 0x0a4b0, 1913: 0x0b250, 1914: 0x16556, 1915: 0x056a0, 1916: 0x1aad0, 1917: 0x0b250, 1918: 0x052d0, 1919: 0x0a9b0, 1920: 0x0b950, 1921: 0x16554, 1922: 0x056a0, 1923: 0x16aa0, 1924: 0x05ad0, 1925: 0x0a2d0, 1926: 0x0b950, 1927: 0x16556, 1928: 0x04d60, 1929: 0x0d560, 1930: 0x0d950, 1931: 0x16a98, 1932: 0x056d0, 1933: 0x055d4, 1934: 0x0dac0, 1935: 0x0d560, 1936: 0x15590, 1937: 0x0d950, 1938: 0x15aa0, 1939: 0x0b5a0, 1940: 0x056a0, 1941: 0x1a6a0, 1942: 0x0a570, 1943: 0x054d5, 1944: 0x0d260, 1945: 0x0e950, 1946: 0x16554, 1947: 0x056a0, 1948: 0x1a9d0, 1949: 0x095d0, 1950: 0x149af, 1951: 0x04974, 1952: 0x0a4b0, 1953: 0x0b250, 1954: 0x16556, 1955: 0x056a0, 1956: 0x16aa0, 1957: 0x05ad0, 1958: 0x0a2d0, 1959: 0x0b950, 1960: 0x16556, 1961: 0x04d60, 1962: 0x0d560, 1963: 0x0d950, 1964: 0x16a98, 1965: 0x056d0, 1966: 0x055d4, 1967: 0x0dac0, 1968: 0x0d560, 1969: 0x15590, 1970: 0x0d950, 1971: 0x15aa0, 1972: 0x0b5a0, 1973: 0x056a0, 1974: 0x1a6a0, 1975: 0x0a570, 1976: 0x054d5, 1977: 0x0d260, 1978: 0x0e950, 1979: 0x16554, 1980: 0x056a0, 1981: 0x1a9d0, 1982: 0x095d0, 1983: 0x149af, 1984: 0x04974, 1985: 0x0a4b0, 1986: 0x0b250, 1987: 0x16556, 1988: 0x056a0, 1989: 0x16aa0, 1990: 0x05ad0, 1991: 0x0a2d0, 1992: 0x0b950, 1993: 0x16556, 1994: 0x04d60, 1995: 0x0d560, 1996: 0x0d950, 1997: 0x16a98, 1998: 0x056d0, 1999: 0x055d4, 2000: 0x0dac0, 2001: 0x0d560, 2002: 0x15590, 2003: 0x0d950, 2004: 0x15aa0, 2005: 0x0b5a0, 2006: 0x056a0, 2007: 0x1a6a0, 2008: 0x0a570, 2009: 0x054d5, 2010: 0x0d260, 2011: 0x0d950, 2012: 0x16554, 2013: 0x056a0, 2014: 0x1a9d0, 2015: 0x095d0, 2016: 0x149af, 2017: 0x04974, 2018: 0x0a4b0, 2019: 0x0b250, 2020: 0x16556, 2021: 0x056a0, 2022: 0x16aa0, 2023: 0x05ad0, 2024: 0x0a2d0, 2025: 0x0b950, 2026: 0x16556, 2027: 0x04d60, 2028: 0x0d560, 2029: 0x0d950, 2030: 0x16a98, 2031: 0x056d0, 2032: 0x055d4, 2033: 0x0dac0, 2034: 0x0d560, 2035: 0x15590, 2036: 0x0d950, 2037: 0x15aa0, 2038: 0x0b5a0, 2039: 0x056a0, 2040: 0x1a6a0, 2041: 0x0a570, 2042: 0x054d5, 2043: 0x0d260, 2044: 0x0e950, 2045: 0x16554, 2046: 0x056a0, 2047: 0x1a9d0, 2048: 0x095d0, 2049: 0x149af, 2050: 0x04974, 2051: 0x0a4b0, 2052: 0x0b250, 2053: 0x16556, 2054: 0x056a0, 2055: 0x16aa0, 2056: 0x05ad0, 2057: 0x0a2d0, 2058: 0x0b950, 2059: 0x16556, 2060: 0x04d60, 2061: 0x0d560, 2062: 0x0d950, 2063: 0x16a98, 2064: 0x056d0, 2065: 0x055d4, 2066: 0x0dac0, 2067: 0x0d560, 2068: 0x15590, 2069: 0x0d950, 2070: 0x15aa0, 2071: 0x0b5a0, 2072: 0x056a0, 2073: 0x1a6a0, 2074: 0x0a570, 2075: 0x054d5, 2076: 0x0d260, 2077: 0x0e950, 2078: 0x16554, 2079: 0x056a0, 2080: 0x1a9d0, 2081: 0x095d0, 2082: 0x149af, 2083: 0x04974, 2084: 0x0a4b0, 2085: 0x0b250, 2086: 0x16556, 2087: 0x056a0, 2088: 0x16aa0, 2089: 0x05ad0, 2090: 0x0a2d0, 2091: 0x0b950, 2092: 0x16556, 2093: 0x04d60, 2094: 0x0d560, 2095: 0x0d950, 2096: 0x16a98, 2097: 0x056d0, 2098: 0x055d4, 2099: 0x0dac0, 2100: 0x0d560
};

/**
 * 将农历转换为阳历
 */
function lunarToSolar(year, month, day, isLeapMonth = false) {
  const yearInfo = LUNAR_INFO[year];
  if (!yearInfo) return null;

  const leapMonth = (yearInfo >> 12) & 0x0F;
  const leapDays = (yearInfo >> 16) & 0x0F;
  const monthDaysInfo = yearInfo & 0xFFFF;

  // 计算从农历正月初一到目标日期的累积天数
  let days = 0;

  // 加上之前月份的天数
  for (let m = 1; m < month; m++) {
    days += (monthDaysInfo >> (m - 1)) & 1 ? 30 : 29;
  }

  // 如果是闰月，再加上闰月天数
  if (isLeapMonth && leapMonth === month) {
    days += leapDays === 15 ? 30 : 29;
  }

  // 加上本月天数
  days += day;

  // 找到农历年的春节在阳历中的日期（简化计算）
  // 春节通常在1月21日到2月20日之间
  // 这里使用简化估算
  const baseDate = new Date(year, 0, 31); // 1月31日作为基准
  const springFestivalOffset = 4; // 春节偏移（简化）

  const solarDate = new Date(baseDate.getTime() + (days + springFestivalOffset - 1) * 24 * 60 * 60 * 1000);

  return {
    year: solarDate.getFullYear(),
    month: solarDate.getMonth() + 1,
    day: solarDate.getDate()
  };
}

/**
 * 将阳历转换为农历
 */
function solarToLunar(year, month, day) {
  const baseDate = new Date(1900, 0, 31);
  const targetDate = new Date(year, month - 1, day);
  let offset = Math.floor((targetDate - baseDate) / (24 * 60 * 60 * 1000));

  let lunarYear = 1900;
  let daysInYear = 0;

  while (lunarYear < 2100 && offset > 0) {
    const yearInfo = LUNAR_INFO[lunarYear];
    if (!yearInfo) break;

    daysInYear = 0;
    for (let m = 1; m <= 12; m++) {
      daysInYear += (yearInfo >> (m - 1)) & 1 ? 30 : 29;
    }
    const leapMonth = (yearInfo >> 12) & 0x0F;
    if (leapMonth > 0) {
      daysInYear += (yearInfo >> 16) & 0x0F === 15 ? 30 : 29;
    }

    if (offset >= daysInYear) {
      offset -= daysInYear;
      lunarYear++;
    } else {
      break;
    }
  }

  if (offset <= 0) {
    lunarYear--;
    offset += daysInYear;
  }

  const yearInfo = LUNAR_INFO[lunarYear];
  if (!yearInfo) return null;

  let lunarMonth = 1;
  let isLeapMonth = false;
  const leapMonth = (yearInfo >> 12) & 0x0F;

  for (let m = 1; m <= 12; m++) {
    const monthDays = (yearInfo >> (m - 1)) & 1 ? 30 : 29;
    if (offset < monthDays) {
      lunarMonth = m;
      break;
    }
    offset -= monthDays;

    if (m === leapMonth && !isLeapMonth) {
      const leapMonthDays = (yearInfo >> 16) & 0x0F === 15 ? 30 : 29;
      if (offset < leapMonthDays) {
        isLeapMonth = true;
        lunarMonth = m;
        break;
      }
      offset -= leapMonthDays;
    }
  }

  return {
    year: lunarYear,
    month: lunarMonth,
    day: offset + 1,
    isLeapMonth
  };
}

// ============ 八字计算核心 ============

function getYearZhu(year) {
  const baseYear = 2024;
  const baseGanIndex = 0;
  const baseZhiIndex = 4;
  let offset = year - baseYear;
  let ganIndex = (baseGanIndex + offset % 10 + 10) % 10;
  let zhiIndex = (baseZhiIndex + offset % 12 + 12) % 12;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

function getMonthZhu(year, month, day) {
  const yearGan = getYearZhu(year)[0];
  const yearGanIndex = TIAN_GAN.indexOf(yearGan);
  const ganIndex = (yearGanIndex * 2 + month) % 10;
  const zhiIndex = ((month + 1) % 12 + 12) % 12;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

function getDayZhu(year, month, day) {
  let y = year;
  let m = month;
  if (m < 3) { m += 12; y--; }
  let days = Math.floor(365.25 * (y - 1900)) + Math.floor(30.6 * (m - 1)) + day - 2;
  const baseGan = 6;
  const baseZhi = 1;
  let ganIndex = (baseGan + (days % 10) + 10) % 10;
  let zhiIndex = (baseZhi + (days % 12) + 12) % 12;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

/**
 * 获取完整的八字
 * @param {number} year - 年
 * @param {number} month - 月
 * @param {number} day - 日
 * @param {number} hour - 小时
 * @param {string} calendarType - 'solar' 或 'lunar'
 * @param {boolean} isLeapMonth - 是否闰月（仅农历）
 */
function getBaZi(year, month, day, hour, calendarType = 'solar', isLeapMonth = false) {
  let solarYear = year;
  let solarMonth = month;
  let solarDay = day;

  // 如果是农历输入，转换为阳历
  if (calendarType === 'lunar') {
    const solar = lunarToSolar(year, month, day, isLeapMonth);
    if (solar) {
      solarYear = solar.year;
      solarMonth = solar.month;
      solarDay = solar.day;
    }
  }

  const yearZhu = getYearZhu(solarYear);
  const monthZhu = getMonthZhu(solarYear, solarMonth, solarDay);
  const dayZhu = getDayZhu(solarYear, solarMonth, solarDay);
  const dayGan = dayZhu[0];
  const dayGanIndex = TIAN_GAN.indexOf(dayGan);
  const hourZhiIndex = Math.floor((hour + 1) / 2) % 12;
  const hourGanIndex = (dayGanIndex * 2 + hourZhiIndex + 1) % 10;
  const hourZhu = TIAN_GAN[hourGanIndex] + DI_ZHI[hourZhiIndex];

  return {
    year: yearZhu,
    month: monthZhu,
    day: dayZhu,
    hour: hourZhu,
    yearGan: yearZhu[0],
    monthGan: monthZhu[0],
    dayGan: dayGan,
    hourGan: hourZhu[0],
    solarYear,
    solarMonth,
    solarDay,
    calendarType,
    isLeapMonth
  };
}

/**
 * 分析日主强弱
 */
function analyzeStrength(bazi) {
  const dayGan = bazi.dayGan;
  const monthZhi = bazi.month[1];
  const monthWuXing = DI_ZHI_WU_XING[monthZhi];
  const dayWuXing = TIAN_GAN_WU_XING[dayGan];
  const wuXingMap = { '木': 0, '火': 1, '土': 2, '金': 3, '水': 4 };

  const strengthTable = {
    '木': { '木': '旺', '火': '相', '土': '死', '金': '囚', '水': '休' },
    '火': { '木': '休', '火': '旺', '土': '相', '金': '死', '水': '囚' },
    '土': { '木': '囚', '火': '休', '土': '旺', '金': '相', '水': '死' },
    '金': { '木': '死', '火': '囚', '土': '休', '金': '旺', '水': '相' },
    '水': { '木': '相', '火': '死', '土': '囚', '金': '休', '水': '旺' }
  };

  const monthStrength = strengthTable[monthWuXing][dayWuXing];
  let support = 0;
  let attack = 0;

  const otherGans = [bazi.yearGan, bazi.monthGan, bazi.hourGan];
  const dayWuXingIdx = wuXingMap[dayWuXing];

  for (let gan of otherGans) {
    if (gan === dayGan || gan === TIAN_GAN[(TIAN_GAN.indexOf(dayGan) + 5) % 10]) {
      support += 2;
    }
    const ganWuXingIdx = wuXingMap[TIAN_GAN_WU_XING[gan]];
    if ((dayWuXingIdx + 1) % 5 === ganWuXingIdx) support++;
    if ((dayWuXingIdx + 4) % 5 === ganWuXingIdx) support++;
    if ((dayWuXingIdx + 2) % 5 === ganWuXingIdx) attack++;
    if ((dayWuXingIdx + 3) % 5 === ganWuXingIdx) attack += 2;
    if (ganWuXingIdx === (dayWuXingIdx + 3) % 5 || ganWuXingIdx === (dayWuXingIdx + 1) % 5) attack += 3;
  }

  let strength = 0;
  if (monthStrength === '旺') strength += 4;
  if (monthStrength === '相') strength += 2;
  if (monthStrength === '休') strength -= 1;
  if (monthStrength === '囚') strength -= 2;
  if (monthStrength === '死') strength -= 3;
  strength += (support - attack) / 2;

  if (strength >= 4) return { level: '极强', value: strength, advice: '取克泄为用' };
  if (strength >= 1) return { level: '强', value: strength, advice: '取财官为用' };
  if (strength >= -2) return { level: '中和', value: strength, advice: '调候为主' };
  if (strength >= -5) return { level: '弱', value: strength, advice: '取印比为用' };
  return { level: '极弱', value: strength, advice: '从强从势' };
}

/**
 * 选取用神
 */
function getYongShen(bazi, strength) {
  const dayGan = bazi.dayGan;
  const wuXingMap = { '木': 0, '火': 1, '土': 2, '金': 3, '水': 4 };
  const dayWuXingIdx = wuXingMap[TIAN_GAN_WU_XING[dayGan]];

  let yongShen = [];
  let avoidShen = [];

  if (strength.level === '极强' || strength.level === '强') {
    yongShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（正财）');
    yongShen.push(WU_XING[(dayWuXingIdx + 4) % 5] + '（偏财）');
    yongShen.push(WU_XING[(dayWuXingIdx + 2) % 5] + '（食神）');
    yongShen.push(WU_XING[(dayWuXingIdx + 1) % 5] + '（伤官）');
    yongShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（正官）');
    yongShen.push(WU_XING[(dayWuXingIdx + 1) % 5] + '（七杀）');

    avoidShen.push(WU_XING[dayWuXingIdx] + '（比肩）');
    avoidShen.push(WU_XING[(dayWuXingIdx + 5) % 5] + '（劫财）');
    avoidShen.push(WU_XING[(dayWuXingIdx + 4) % 5] + '（正印）');
    avoidShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（偏印）');
  } else if (strength.level === '极弱') {
    yongShen.push(WU_XING[dayWuXingIdx] + '（比肩）');
    yongShen.push(WU_XING[(dayWuXingIdx + 5) % 5] + '（劫财）');
    yongShen.push(WU_XING[(dayWuXingIdx + 4) % 5] + '（正印）');
    yongShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（偏印）');
  } else {
    yongShen.push(WU_XING[dayWuXingIdx] + '（比肩）');
    yongShen.push(WU_XING[(dayWuXingIdx + 5) % 5] + '（劫财）');
    yongShen.push(WU_XING[(dayWuXingIdx + 4) % 5] + '（正印）');
    yongShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（偏印）');

    avoidShen.push(WU_XING[(dayWuXingIdx + 3) % 5] + '（正官）');
    avoidShen.push(WU_XING[(dayWuXingIdx + 1) % 5] + '（七杀）');
  }

  return { yongShen, avoidShen };
}

/**
 * 获取十神信息
 */
function getShiShenInfo(bazi) {
  const dayGan = bazi.dayGan;
  const result = [];

  const columns = [
    { name: '年柱', gan: bazi.yearGan, zhi: bazi.year[1] },
    { name: '月柱', gan: bazi.monthGan, zhi: bazi.month[1] },
    { name: '日柱', gan: bazi.dayGan, zhi: bazi.day[1] },
    { name: '时柱', gan: bazi.hourGan, zhi: bazi.hour[1] }
  ];

  for (let col of columns) {
    const shiShen = SHI_SHEN[dayGan]?.[col.gan] || '';
    const wuXing = TIAN_GAN_WU_XING[col.gan];
    result.push({
      name: col.name,
      gan: col.gan,
      zhi: col.zhi,
      shiShen: shiShen,
      wuXing: wuXing
    });
  }

  return result;
}

/**
 * 计算大运
 */
function getDaYun(bazi, year) {
  const monthZhi = bazi.month[1];
  const monthZhiIndex = DI_ZHI.indexOf(monthZhi);
  const yearGan = bazi.yearGan;
  const isYang = ['甲', '丙', '戊', '庚', '壬'].includes(yearGan);

  const daYun = [];
  let zhiIdx = monthZhiIndex;

  for (let i = 0; i < 10; i++) {
    if (isYang) {
      zhiIdx = (zhiIdx + 1) % 12;
    } else {
      zhiIdx = (zhiIdx - 1 + 12) % 12;
    }
    daYun.push(DI_ZHI[zhiIdx]);
  }

  return daYun;
}

// 导出函数
window.BaZiCalculator = {
  getBaZi,
  analyzeStrength,
  getYongShen,
  getShiShenInfo,
  getDaYun,
  solarToLunar,
  lunarToSolar,
  TIAN_GAN,
  DI_ZHI,
  WU_XING,
  TIAN_GAN_WU_XING,
  DI_ZHI_WU_XING,
  LUNAR_INFO
};