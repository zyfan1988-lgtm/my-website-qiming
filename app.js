/**
 * 周易起名应用 - 核心逻辑
 */

// 五行-偏旁部首映射表
const WU_XING_RADICALS = {
  '木': ['木', '林', '森', '树', '柏', '松', '杉', '杨', '柳', '桂', '梅', '枫', '楠', '槐', '椿', '梓', '桃', '枣', '根', '枝', '叶', '草', '芬', '芳', '芸', '芷', '若', '苗', '茜', '荣', '荷', '莲', '莹', '滨', '荣'],
  '火': ['火', '炎', '焰', '焱', '炬', '炭', '烧', '烟', '照', '焕', '炽', '煜', '炜', '熠', '光', '辉', '耀', '旦', '旭', '昊', '昌', '明', '晶', '颖', '熙', '焙', '焚', '然', '杰', '炀'],
  '土': ['土', '坊', '坤', '城', '培', '基', '壤', '增', '墨', '圣', '地在', '壁', '坠', '垣', '埔', '埔', '均', '坦', '坤', '厚', '庄', '店', '堪', '境', '增', '士', '吉', '志', '壹', '壵'],
  '金': ['金', '银', '铜', '铁', '锡', '铝', '锌', '钢', '铭', '锋', '锐', '钧', '铛', '铠', '铖', '锦', '锻', '镜', '镶', '玉', '珍', '珠', '琳', '琅', '琼', '瑶', '琪', '瑾', '瑟', '瑞', '瑶'],
  '水': ['水', '泉', '河', '湖', '海', '波', '涛', '浪', '洁', '清', '渊', '润', '潮', '汐', '溪', '泽', '沛', '沅', '津', '洁', '瀚', '瀛', '漾', '沐', '淳', '泰', '溢', '淑', '湛', '温', '波']
};

// 常用起名用字（带寓意）
const NAME_CHARACTERS = {
  '木': [
    { char: '梓', meaning: '梓树，寓意生机勃勃、茁壮成长' },
    { char: '桐', meaning: '梧桐，象征高洁、祥瑞' },
    { char: '楠', meaning: '楠木，象征稳重、尊贵' },
    { char: '森', meaning: '森林，象征旺盛的生命力' },
    { char: '霖', meaning: '甘霖，象征恩泽、济世' },
    { char: '松', meaning: '青松，象征坚韧、长寿' },
    { char: '柏', meaning: '翠柏，象征坚强、长寿' },
    { char: '桦', meaning: '白桦，象征新生、希望' },
    { char: '桂', meaning: '桂花，象征高贵、吉祥' },
    { char: '桃', meaning: '桃树，象征美好、爱情' },
    { char: '林', meaning: '树林，象征团结、力量' },
    { char: '梦', meaning: '梦想，象征追求、志向' },
    { char: '杨', meaning: '杨树，象征挺拔、正义' },
    { char: '萱', meaning: '萱草，象征忘忧、快乐' },
    { char: '苗', meaning: '禾苗，象征希望、成长' }
  ],
  '火': [
    { char: '炎', meaning: '炎热，象征热情、活力' },
    { char: '烨', meaning: '火光闪耀，象征光明、辉煌' },
    { char: '煌', meaning: '辉煌，象征繁荣、显耀' },
    { char: '昌', meaning: '昌盛，象征兴旺、发达' },
    { char: '明', meaning: '光明，象征睿智、清晰' },
    { char: '昭', meaning: '昭著，象征显著、明了' },
    { char: '晟', meaning: '旺盛，象征兴盛、光明' },
    { char: '晴', meaning: '晴天，象征开朗、向上' },
    { char: '熠', meaning: '光耀，象征光辉、卓越' },
    { char: '耀', meaning: '照耀，象征荣耀、光芒' },
    { char: '丹', meaning: '红色，象征赤诚、热烈' },
    { char: '炜', meaning: '光彩，象征明亮、有光彩' },
    { char: '焕', meaning: '焕发，象征新生的力量' },
    { char: '燃', meaning: '燃烧，象征热情、动力' },
    { char: '灿', meaning: '灿烂，象征辉煌、光明' }
  ],
  '土': [
    { char: '垚', meaning: '山高，象征崇高、稳定' },
    { char: '轩', meaning: '高扬，象征气度、不凡' },
    { char: '城', meaning: '城墙，象征坚固、保障' },
    { char: '培', meaning: '培育，象征培养、成长' },
    { char: '基', meaning: '基础，象征稳固、根本' },
    { char: '墨', meaning: '墨水，象征文雅、学识' },
    { char: '堂', meaning: '殿堂，象征尊贵、气派' },
    { char: '坚', meaning: '坚固，象征坚定、坚强' },
    { char: '坤', meaning: '大地，象征宽厚、包容' },
    { char: '厚', meaning: '厚重，象征稳重、厚道' },
    { char: '坦', meaning: '平坦，象征坦荡、正直' },
    { char: '均', meaning: '均衡，象征公平、和谐' },
    { char: '圣', meaning: '神圣，象征崇高、纯洁' },
    { char: '域', meaning: '领域，象征疆界、范围' },
    { char: '在', meaning: '存在，象征坦然、自在' }
  ],
  '金': [
    { char: '锦', meaning: '锦缎，象征华丽、尊贵' },
    { char: '锋', meaning: '锋芒，象征锐利、勇敢' },
    { char: '铭', meaning: '铭记，象征记念、坚定' },
    { char: '鑫', meaning: '兴盛，象征财源广进' },
    { char: '铎', meaning: '大铃，象征权威、震慑' },
    { char: '钧', meaning: '古代重量单位，象征尊贵' },
    { char: '铖', meaning: '纯金属，象征纯粹、坚定' },
    { char: '镜', meaning: '明镜，象征清晰、明智' },
    { char: '钰', meaning: '珍宝，象征珍贵、宝物' },
    { char: '锡', meaning: '金属，象征坚固、柔韧' },
    { char: '银', meaning: '白银，象征纯洁、富贵' },
    { char: '铜', meaning: '青铜，象征稳重、耐久' },
    { char: '锐', meaning: '锐利，象征敏锐、进取' },
    { char: '钟', meaning: '钟声，象征庄严、厚重' },
    { char: '铠', meaning: '铠甲，象征防护、勇敢' }
  ],
  '水': [
    { char: '泽', meaning: '润泽，象征恩惠、仁慈' },
    { char: '润', meaning: '滋润，象征给予、恩泽' },
    { char: '涵', meaning: '包容，象征胸怀宽广' },
    { char: '清', meaning: '清澈，象征纯洁、高尚' },
    { char: '洁', meaning: '洁净，象征纯真、无瑕' },
    { char: '澜', meaning: '波澜，象征气势、壮阔' },
    { char: '波', meaning: '波浪，象征起伏、动力' },
    { char: '涛', meaning: '波涛，象征汹涌、力量' },
    { char: '瀚', meaning: '广大，象征渊博、宽广' },
    { char: '溢', meaning: '溢出，象征丰盈、充足' },
    { char: '泉', meaning: '泉水，象征源源不断' },
    { char: '溪', meaning: '溪流，象征清澈、纯净' },
    { char: '沛', meaning: '盛大，象征旺盛、充沛' },
    { char: '洋', meaning: '海洋，象征包容、广大' },
    { char: '渊', meaning: '深渊，象征深邃、稳重' }
  ]
};

// 常用作名字的吉字
const GOOD_CHARS = [
  // 单字
  { char: '睿', meaning: '明智、睿智', wuXing: '金' },
  { char: '泽', meaning: '恩泽、润泽', wuXing: '水' },
  { char: '博', meaning: '博学、宽广', wuXing: '水' },
  { char: '雅', meaning: '高雅、文雅', wuXing: '木' },
  { char: '欣', meaning: '欣喜、美好', wuXing: '木' },
  { char: '宇', meaning: '宇宙、广阔', wuXing: '土' },
  { char: '涵', meaning: '包容、涵养', wuXing: '水' },
  { char: '梓', meaning: '梓树、生机', wuXing: '木' },
  { char: '霖', meaning: '甘霖、恩泽', wuXing: '木' },
  { char: '煜', meaning: '光耀、照耀', wuXing: '火' },
  { char: '煊', meaning: '光明、显赫', wuXing: '火' },
  { char: '晨', meaning: '清晨、希望', wuXing: '火' },
  { char: '昊', meaning: '苍天、广阔', wuXing: '火' },
  { char: '瑞', meaning: '祥瑞、吉祥', wuXing: '金' },
  { char: '瑶', meaning: '美玉、珍贵', wuXing: '火' },
  { char: '琳', meaning: '美玉、美好', wuXing: '木' },
  { char: '琪', meaning: '美玉、珍异', wuXing: '木' },
  { char: '瑾', meaning: '美玉、纯洁', wuXing: '火' },
  { char: '宁', meaning: '安宁、平静', wuXing: '火' },
  { char: '安', meaning: '平安、安定', wuXing: '土' }
];

/**
 * 根据八字获取推荐名字
 */
function getRecommendedNames(bazi, yongShen, count = 10) {
  // 从用神中提取需要的五行
  const targetWuXing = yongShen.map(s => {
    for (let wx of ['木', '火', '土', '金', '水']) {
      if (s.includes(wx)) return wx;
    }
    return null;
  }).filter(Boolean);

  if (targetWuXing.length === 0) {
    // 默认使用日主五行
    const dayWuXing = window.BaZiCalculator.TIAN_GAN_WU_XING[bazi.dayGan];
    targetWuXing.push(dayWuXing);
  }

  const names = [];

  // 为每个目标五行选取名字
  for (let wx of targetWuXing) {
    const chars = NAME_CHARACTERS[wx] || [];
    for (let item of chars) {
      if (names.length >= count * 2) break;
      names.push({
        char: item.char,
        meaning: item.meaning,
        wuXing: wx,
        match: true
      });
    }
  }

  // 如果不够，补充其他吉字
  if (names.length < count) {
    for (let item of GOOD_CHARS) {
      if (names.length >= count * 2) break;
      if (!names.find(n => n.char === item.char)) {
        names.push({
          char: item.char,
          meaning: item.meaning,
          wuXing: item.wuXing,
          match: targetWuXing.includes(item.wuXing)
        });
      }
    }
  }

  // 标记匹配度
  return names.map(n => ({
    ...n,
    matchLevel: targetWuXing.includes(n.wuXing) ? '大吉' : '次吉'
  })).slice(0, count);
}

/**
 * 生成名字组合
 */
function generateNameCombinations(names) {
  const combinations = [];

  // 两字名组合
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      combinations.push({
        name: names[i].char + names[j].char,
        meaning: names[i].meaning + '，' + names[j].meaning,
        wuXing: names[i].wuXing + '+' + names[j].wuXing,
        score: (names[i].match ? 10 : 5) + (names[j].match ? 10 : 5)
      });
    }
  }

  // 按评分排序
  return combinations.sort(function(a, b) { return b.score - a.score; });
}

/**
 * 获取五行颜色对应
 */
function getWuXingColor(wx) {
  const colors = {
    '木': '#4CAF50',
    '火': '#F44336',
    '土': '#795548',
    '金': '#9E9E9E',
    '水': '#2196F3'
  };
  return colors[wx] || '#666';
}

/**
 * 分析八字详细解读
 */
function analyzeBaZiDetailed(bazi, strength, yongShen) {
  const result = {
    bazi: bazi,
    strength: strength,
    yongShen: yongShen,
    overall: '',
    career: '',
    wealth: '',
    health: '',
    relationships: ''
  };

  try {
    const dayGan = bazi.dayGan;
    const wuXing = window.BaZiCalculator.TIAN_GAN_WU_XING[dayGan];

    // 总体评述
    const strengthText = {
      '极强': '您的命局非常强旺，气势磅礴，具备领导者的潜质。',
      '强': '您的命局较为强旺，有积极的进取心和行动力。',
      '中和': '您的命局较为平衡，性格温和，适应能力强。',
      '弱': '您的命局较弱，需要借助外部力量来提升运势。',
      '极弱': '您的命局较弱，但若顺势而为，反而能获得意外收获。'
    };
    result.overall = strengthText[strength.level] + '您的日主为' + dayGan + '（' + wuXing + '）。';

    // 事业分析
    if (strength.level === '极强' || strength.level === '强') {
      result.career = '适合从事需要魄力和决策力的工作，如企业管理、创业投资。';
    } else {
      result.career = '适合从事稳定发展型的工作，如技术研发、学术研究。';
    }

    // 财运分析
    result.wealth = yongShen.yongShen.some(function(s) { return s.indexOf('财') !== -1; })
      ? '财星为用，财运较好，适合经商或投资理财。'
      : '印比为用，财运平稳，宜积累知识技能来提升财运。';

    // 健康分析
    result.health = '注意调养脾胃和肺部健康，保持良好的作息习惯。';

    // 感情分析
    result.relationships = '需根据具体命局分析，大运流年对感情影响显著。';
  } catch (err) {
    console.error('analyzeBaZiDetailed 出错:', err);
  }

  return result;
}

/**
 * 姓氏笔画映射表（康熙字典笔画数）
 */
const SURNAME_STROKES = {
  '李': 7, '王': 4, '张': 11, '刘': 6, '陈': 10, '杨': 7, '赵': 9, '黄': 11,
  '周': 8, '吴': 7, '徐': 11, '孙': 10, '胡': 9, '朱': 6, '高': 10, '林': 8,
  '何': 7, '郭': 15, '马': 10, '罗': 14, '梁': 11, '宋': 7, '郑': 8, '谢': 12,
  '韩': 12, '唐': 10, '冯': 12, '于': 3, '董': 12, '萧': 11, '程': 12, '曹': 11,
  '袁': 10, '邓': 12, '许': 11, '傅': 12, '沈': 8, '曾': 12, '彭': 12, '吕': 7,
  '苏': 10, '卢': 7, '蒋': 12, '蔡': 11, '贾': 13, '丁': 2, '魏': 12, '薛': 16,
  '叶': 12, '阎': 14, '余': 7, '潘': 12, '杜': 7, '夏': 10, '钟': 9, '汪': 7,
  '田': 5, '任': 6, '姜': 9, '范': 8, '方': 4, '石': 5, '谭': 12, '廖': 14,
  '韦': 9, '金': 8, '夏': 10, '覃': 12, '武': 8, '乔': 6, '赖': 13, '龚': 11,
  '文': 4, '安': 6, '易': 8, '贺': 12, '段': 12, '雷': 13, '钱': 13, '汤': 12,
  '黎': 15, '常': 11, '俞': 9, '秦': 10, '江': 7, '柳': 9, '永': 5, '元': 4,
  '司': 5, '邵': 8, '康': 11, '伍': 6, '卜': 2, '顾': 13, '孟': 8, '穆': 13,
  '尹': 4, '姚': 9, '湛': 13, '祁': 8, '毛': 4, '禹': 9, '狄': 5, '米': 6,
  '贝': 4, '明': 8, '臧': 14, '计': 10, '伏': 6, '成': 6, '戴': 12, '谈': 14,
  '茅': 8, '庞': 11, '熊': 14, '纪': 9, '舒': 12, '屈': 8, '项': 12, '祝': 9,
  '阮': 6, '蓝': 13, '闵': 12, '席': 11, '季': 8, '麻': 11, '强': 12,
  '路': 13, '娄': 12, '危': 6, '童': 12, '颜': 16, '梅': 11, '盛': 11,
  '刁': 2, '丘': 5, '骆': 11, '樊': 15, '凌': 10, '霍': 13, '虞': 13,
  '万': 3, '支': 4, '柯': 11, '管': 14, '莫': 11, '经': 13, '房': 8,
  '缪': 14, '干': 3, '解': 11, '应': 7, '宗': 8, '丁': 2, '宣': 9,
  '邓': 12, '郁': 8, '单': 12, '杭': 10, '洪': 9, '包': 5, '诸': 15,
  '左': 5, '石': 5, '崔': 11, '吉': 6, '钮': 8, '龚': 11, '程': 12, '嵇': 12,
  '邢': 6, '滑': 13, '裴': 12, '陆': 11, '荣': 12, '翁': 10, '荀': 9, '羊': 6,
  '於': 8, '惠': 12, '甄': 13, '家': 10, '封': 9, '芮': 7, '羿': 6,
  '储': 12, '邬': 16, '井': 4, '段': 12, '富': 12, '巫': 7, '乌': 4, '焦': 12,
  '巴': 4, '弓': 3, '牧': 8, '山': 3, '谷': 7, '车': 4, '侯': 10,
  '全': 6, '班': 10, '仰': 6, '秋': 9, '仲': 6, '伊': 6, '甯': 11, '仇': 4,
  '栾': 11, '暴': 15, '甘': 5, '钭': 8, '厉': 5, '戎': 6, '祖': 9, '符': 11,
  '景': 12, '詹': 13, '束': 7, '龙': 16, '叶': 12, '幸': 8, '司': 5, '韶': 14,
  '郜': 11, '蓟': 14, '薄': 16, '印': 6, '宿': 11, '白': 5, '怀': 7, '蒲': 13,
  '台': 5, '舆': 17, '苍': 12, '寻': 6, '连': 11, '召': 5, '双': 14, '闻': 14,
  '莘': 11, '党': 10, '翟': 12, '贡': 10, '劳': 7, '逄': 9, '姬': 8, '申': 5,
  '扶': 6, '堵': 11, '冉': 5, '宰': 10, '郦': 15, '雍': 13, '却': 6, '璩': 17,
  '桑': 10, '桂': 10, '濮': 16, '牛': 4, '寿': 7, '通': 10, '边': 10, '扈': 8,
  '燕': 16, '冀': 16, '浦': 11, '尚': 8, '农': 6, '温': 12, '别': 7, '庄': 6,
  '晏': 10, '柴': 10, '瞿': 14, '充': 6, '慕': 14, '连': 11, '茹': 11,
  '习': 3, '宦': 9, '艾': 5, '鱼': 11, '容': 10, '向': 6, '古': 5,
  '易': 8, '慎': 14, '戈': 4, '廖': 14, '庾': 8, '终': 8, '暨': 12, '居': 8,
  '衡': 16, '步': 8, '都': 12, '耿': 10, '满': 14, '弘': 5, '匡': 6, '国': 11,
  '文': 4, '寇': 11, '广': 3, '禄': 14, '阙': 14, '东': 5, '殳': 4, '沃': 7,
  '利': 7, '蔚': 14, '越': 12, '夔': 17, '隆': 12, '师': 6, '巩': 6, '厍': 6,
  '聂': 13, '晁': 10, '勾': 4, '敖': 10, '融': 16, '冷': 7, '訾': 10, '辛': 7,
  '阚': 13, '那': 6, '简': 18, '饶': 15, '空': 8, '毋': 4, '沙': 7, '乜': 2,
  '养': 9, '鞠': 17, '须': 9, '丰': 8, '巢': 11, '关': 6, '相': 9, '查': 9,
  '后': 6, '荆': 9, '红': 6, '游': 12, '竺': 8, '权': 15, '逯': 11, '盖': 11,
  '益': 10, '桓': 10, '公': 4, '俟': 9, '晋': 10, '楚': 13, '鄢': 12, '闫': 11,
  '活': 9, '矫': 15, '凯': 12, '蔚': 14, '昔': 8, '济': 9, '恭': 10, '勇': 9,
  '刚': 6, '竹': 6, '节': 8, '贵': 12, '降': 8, '断': 11, '址': 8, '操': 16,
  '平': 5, '扎': 4, '扛': 6, '坯': 8, '坡': 8, '坦': 8, '坏': 7, '坟': 7,
  '坑': 7, '折': 8, '坍': 7, '坐': 7, '坠': 8, '隍': 12, '陛': 9, '除': 9,
  '院': 9, '陷': 10, '陪': 11
};

/**
 * 姓氏五行映射
 */
const SURNAME_WU_XING = {
  '木': ['李', '杨', '柳', '梅', '桂', '枫', '林', '森', '柏', '松', '桃', '竹', '章', '蔡', '艾', '荔', '楚', '楷', '枫', '樊', '戚', '邹', '熊'],
  '火': ['马', '冯', '丁', '历', '崔', '时', '烧', '炎', '焱', '炬', '烽', '焕', '煜', '炜', '熠', '火', '灯', '灰', '灾', '灿', '灼', '灵', '炎'],
  '土': ['黄', '胡', '于', '梁', '杜', '宋', '郑', '谢', '王', '闫', '赵', '钱', '孙', '叶', '吴', '何', '高', '顾', '朱', '秦', '尤', '许', '沈'],
  '金': ['金', '银', '铜', '铁', '锡', '钢', '铭', '锋', '锐', '钧', '铛', '刘', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马'],
  '水': ['何', '郭', '冯', '汤', '洪', '夏', '武', '邓', '郑', '萧', '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕', '苏', '卢', '蒋']
};

/**
 * 分析姓氏
 */
function analyzeSurname(surname, generation, bazi, yongShen, gender) {
  console.log('analyzeSurname 被调用', {surname: surname, generation: generation, bazi: bazi});

  try {
    var dayWuXing = window.BaZiCalculator.TIAN_GAN_WU_XING[bazi.dayGan];
    console.log('日主五行:', dayWuXing);
    var wuXingMap = { '木': 0, '火': 1, '土': 2, '金': 3, '水': 4 };

    // 查找姓氏五行
    var surnameWuXing = null;
    for (var i = 0; i < ['木', '火', '土', '金', '水'].length; i++) {
      var wx = ['木', '火', '土', '金', '水'][i];
      if (SURNAME_WU_XING[wx] && SURNAME_WU_XING[wx].indexOf(surname) !== -1) {
        surnameWuXing = wx;
        break;
      }
    }
    console.log('姓氏五行(查找结果):', surnameWuXing);

    // 默认为其他（根据笔画数）
    if (!surnameWuXing) {
      var strokes = SURNAME_STROKES[surname] || (Math.floor(Math.random() * 5) + 7);
      var wuXingIndex = (strokes % 5);
      surnameWuXing = ['木', '火', '土', '金', '水'][wuXingIndex];
      console.log('姓氏五行(笔画计算):', surnameWuXing, '笔画:', strokes);
    }

    var strokes = SURNAME_STROKES[surname] || 8;
    var surnameWuXingIdx = wuXingMap[surnameWuXing];
    var dayWuXingIdx = wuXingMap[dayWuXing];

    // 判断姓氏与日主的关系
    var isSameWuXing = (surnameWuXing === dayWuXing);
    var isSheng = ((surnameWuXingIdx + 1) % 5 === dayWuXingIdx);
    var isKe = ((surnameWuXingIdx + 4) % 5 === dayWuXingIdx);
    var isBang = (((surnameWuXingIdx + 2) % 5 === dayWuXingIdx) || ((surnameWuXingIdx + 3) % 5 === dayWuXingIdx));

    console.log('关系判断:', {isSameWuXing: isSameWuXing, isSheng: isSheng, isKe: isKe, isBang: isBang});

    var description = '';
    var isGood = true;

    if (isSameWuXing) {
      description = '您的姓氏"' + surname + '"属' + surnameWuXing + '行，与日主同五行。起名时宜补足日主所缺的五行，使五行流转通畅。';
      isGood = true;
    } else if (isSheng) {
      description = '您的姓氏"' + surname + '"属' + surnameWuXing + '行，日主为' + dayWuXing + '。姓氏泄日主之气，若名字配合好，可化不利为有利。';
      isGood = true;
    } else if (isKe) {
      description = '您的姓氏"' + surname + '"属' + surnameWuXing + '行，日主为' + dayWuXing + '。姓氏克日主，需要名字中加强日主力量来平衡。';
      isGood = false;
    } else {
      description = '您的姓氏"' + surname + '"属' + surnameWuXing + '行，与日主' + dayWuXing + '形成相帮关系，较为平和。';
      isGood = true;
    }

    return {
      surname: surname,
      wuXing: surnameWuXing,
      strokes: strokes,
      isGood: isGood,
      description: description
    };
  } catch (err) {
    console.error('analyzeSurname 出错:', err);
    return {
      surname: surname,
      wuXing: '木',
      strokes: 8,
      isGood: true,
      description: '姓氏分析异常'
    };
  }
}

/**
 * 根据辈分和用神生成推荐名字
 */
function generateNamesWithGeneration(surname, generation, bazi, yongShen, gender, count) {
  if (count === undefined) count = 20;

  // 从用神中提取需要的五行
  var targetWuXing = [];
  for (var i = 0; i < yongShen.length; i++) {
    var s = yongShen[i];
    for (var j = 0; j < ['木', '火', '土', '金', '水'].length; j++) {
      var wx = ['木', '火', '土', '金', '水'][j];
      if (s.indexOf(wx) !== -1) {
        targetWuXing.push(wx);
        break;
      }
    }
  }

  if (targetWuXing.length === 0) {
    var dayWuXing = window.BaZiCalculator.TIAN_GAN_WU_XING[bazi.dayGan];
    targetWuXing.push(dayWuXing);
  }

  var results = [];

  // 生成两字名或三字名（带辈分）
  for (var i = 0; i < targetWuXing.length; i++) {
    var wx = targetWuXing[i];
    var chars = NAME_CHARACTERS[wx] || [];
    for (var j = 0; j < chars.length; j++) {
      if (results.length >= count * 2) break;

      var item = chars[j];
      var fullName = surname + generation + item.char;
      var matchLevel = (wx === targetWuXing[0]) ? '大吉' : '次吉';

      results.push({
        fullName: fullName,
        surname: surname,
        generation: generation || '',
        givenName: item.char,
        char: item.char,
        meaning: item.meaning,
        wuXing: wx,
        matchLevel: matchLevel
      });
    }
  }

  // 补充其他吉字
  if (results.length < count) {
    for (var i = 0; i < GOOD_CHARS.length; i++) {
      if (results.length >= count * 2) break;
      var item = GOOD_CHARS[i];
      var found = false;
      for (var j = 0; j < results.length; j++) {
        if (results[j].char === item.char) {
          found = true;
          break;
        }
      }
      if (!found) {
        var fullName = surname + generation + item.char;
        results.push({
          fullName: fullName,
          surname: surname,
          generation: generation || '',
          givenName: item.char,
          char: item.char,
          meaning: item.meaning,
          wuXing: item.wuXing,
          matchLevel: (targetWuXing.indexOf(item.wuXing) !== -1) ? '大吉' : '次吉'
        });
      }
    }
  }

  return results.slice(0, count);
}

// 导出函数
window.MingQuizApp = {
  getRecommendedNames,
  generateNameCombinations,
  getWuXingColor,
  analyzeBaZiDetailed,
  analyzeSurname,
  generateNamesWithGeneration,
  GOOD_CHARS,
  NAME_CHARACTERS,
  SURNAME_STROKES,
  SURNAME_WU_XING
};