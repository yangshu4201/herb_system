/*
 * 膳安录首页推荐食谱库
 *
 * 推荐图片统一放在：
 * /images/recommendations/
 *
 * 字段说明：
 * id：唯一标识
 * title：食谱名称
 * desc：首页简要描述
 * image：推荐图片
 * tags：首页标签
 * seasons：适合季节
 * solarTerms：适合节气
 * weatherTags：适合天气标签
 * priority：基础优先级
 *
 * ingredients、method 等字段可供后续食谱详情页使用。
 */

const SPRING_TERMS = [
  '立春',
  '雨水',
  '惊蛰',
  '春分',
  '清明',
  '谷雨'
]

const SUMMER_TERMS = [
  '立夏',
  '小满',
  '芒种',
  '夏至',
  '小暑',
  '大暑'
]

const AUTUMN_TERMS = [
  '立秋',
  '处暑',
  '白露',
  '秋分',
  '寒露',
  '霜降'
]

const WINTER_TERMS = [
  '立冬',
  '小雪',
  '大雪',
  '冬至',
  '小寒',
  '大寒'
]

const RECOMMENDATIONS = [
  /*
   * 春季食谱
   */
  {
    id: 'spring-yam-goji-porridge',
    title: '山药枸杞粥',
    desc: '健脾益气，温润养胃，适合春季日常调养。',
    image:
      '/images/recommendations/spring-yam-goji-porridge.jpg',
    tags: [
      '健脾益气',
      '温润养胃',
      '春日调养'
    ],
    seasons: ['spring'],
    solarTerms: SPRING_TERMS,
    weatherTags: [
      'cool',
      'cloudy'
    ],
    priority: 8,
    duration: '约40分钟',
    difficulty: '简单',
    ingredients: [
      '山药',
      '大米',
      '枸杞',
      '红枣'
    ],
    suitableFor:
      '春季脾胃偏弱、容易疲劳者',
    notice:
      '糖代谢异常人群不宜额外加糖。'
  },
  {
    id: 'spring-shepherd-tofu-soup',
    title: '荠菜豆腐羹',
    desc: '清鲜平和，疏肝和胃，适合春季清淡饮食。',
    image:
      '/images/recommendations/spring-shepherd-tofu-soup.jpg',
    tags: [
      '清淡鲜香',
      '疏肝和胃',
      '春季时蔬'
    ],
    seasons: ['spring'],
    solarTerms: [
      '惊蛰',
      '春分',
      '清明'
    ],
    weatherTags: [
      'cool',
      'cloudy'
    ],
    priority: 8,
    duration: '约25分钟',
    difficulty: '简单',
    ingredients: [
      '荠菜',
      '嫩豆腐',
      '鸡蛋',
      '香菇'
    ],
    suitableFor:
      '春季饮食油腻、食欲一般者',
    notice:
      '荠菜食用前应充分清洗并焯水。'
  },
  {
    id: 'spring-chive-shrimp-porridge',
    title: '韭菜虾仁粥',
    desc: '温中助阳，鲜香易食，适合初春气温偏凉时。',
    image:
      '/images/recommendations/spring-chive-shrimp-porridge.jpg',
    tags: [
      '温中助阳',
      '鲜香开胃',
      '初春食养'
    ],
    seasons: ['spring'],
    solarTerms: [
      '立春',
      '雨水',
      '惊蛰'
    ],
    weatherTags: [
      'cold',
      'cool'
    ],
    priority: 7,
    duration: '约45分钟',
    difficulty: '简单',
    ingredients: [
      '韭菜',
      '虾仁',
      '大米',
      '生姜'
    ],
    suitableFor:
      '初春怕冷、食欲不足者',
    notice:
      '对虾类过敏者不宜食用。'
  },
  {
    id: 'spring-rose-tangerine-tea',
    title: '玫瑰陈皮茶',
    desc: '理气和中，清香舒缓，适合春季情绪紧张时饮用。',
    image:
      '/images/recommendations/spring-rose-tangerine-tea.jpg',
    tags: [
      '疏肝理气',
      '和胃舒缓',
      '春日茶饮'
    ],
    seasons: ['spring'],
    solarTerms: SPRING_TERMS,
    weatherTags: [
      'cloudy',
      'rain'
    ],
    priority: 7,
    duration: '约10分钟',
    difficulty: '简单',
    ingredients: [
      '干玫瑰花',
      '陈皮',
      '温水'
    ],
    suitableFor:
      '情绪紧张、胃口欠佳者',
    notice:
      '孕期及经量较多人群应谨慎饮用。'
  },
  {
    id: 'spring-spinach-pork-liver-soup',
    title: '菠菜猪肝汤',
    desc: '鲜嫩清润，补充营养，适合春季均衡膳食。',
    image:
      '/images/recommendations/spring-spinach-pork-liver-soup.jpg',
    tags: [
      '营养均衡',
      '清润鲜香',
      '春季汤品'
    ],
    seasons: ['spring'],
    solarTerms: [
      '雨水',
      '惊蛰',
      '春分'
    ],
    weatherTags: [
      'cool'
    ],
    priority: 6,
    duration: '约30分钟',
    difficulty: '简单',
    ingredients: [
      '菠菜',
      '猪肝',
      '生姜',
      '枸杞'
    ],
    suitableFor:
      '饮食不均衡、容易疲劳者',
    notice:
      '动物内脏不宜频繁或大量食用。'
  },
  {
    id: 'spring-chrysanthemum-goji-tea',
    title: '菊花枸杞茶',
    desc: '清润甘和，适合春季天气转暖、用眼较多时饮用。',
    image:
      '/images/recommendations/spring-chrysanthemum-goji-tea.jpg',
    tags: [
      '清润明目',
      '甘和茶饮',
      '春季调养'
    ],
    seasons: ['spring'],
    solarTerms: [
      '春分',
      '清明',
      '谷雨'
    ],
    weatherTags: [
      'sunny',
      'hot'
    ],
    priority: 7,
    duration: '约10分钟',
    difficulty: '简单',
    ingredients: [
      '菊花',
      '枸杞',
      '温水'
    ],
    suitableFor:
      '长时间使用手机或电脑者',
    notice:
      '脾胃虚寒、容易腹泻者不宜过量饮用。'
  },

  /*
   * 夏季食谱
   */
  {
    id: 'summer-winter-melon-barley-rib-soup',
    title: '冬瓜薏米排骨汤',
    desc: '清热祛湿，健脾益气，适合夏季湿热天气。',
    image:
      '/images/recommendations/summer-winter-melon-barley-rib-soup.jpg',
    tags: [
      '清热祛湿',
      '健脾益气',
      '夏日食养'
    ],
    seasons: ['summer'],
    solarTerms: SUMMER_TERMS,
    weatherTags: [
      'hot',
      'humid',
      'rain'
    ],
    priority: 10,
    duration: '约90分钟',
    difficulty: '普通',
    ingredients: [
      '冬瓜',
      '薏米',
      '排骨',
      '生姜'
    ],
    suitableFor:
      '夏季湿气偏重、食欲不振者',
    notice:
      '薏米性质偏凉，孕期人群应谨慎食用。'
  },
  {
    id: 'summer-lotus-lily-mung-bean-soup',
    title: '莲子百合绿豆汤',
    desc: '清心润燥，消暑生津，适合炎热晴朗天气。',
    image:
      '/images/recommendations/summer-lotus-lily-mung-bean-soup.jpg',
    tags: [
      '清心消暑',
      '生津润燥',
      '夏日清补'
    ],
    seasons: ['summer'],
    solarTerms: SUMMER_TERMS,
    weatherTags: [
      'hot',
      'sunny'
    ],
    priority: 9,
    duration: '约60分钟',
    difficulty: '简单',
    ingredients: [
      '绿豆',
      '莲子',
      '百合',
      '冰糖'
    ],
    suitableFor:
      '夏季口干、天气炎热时',
    notice:
      '脾胃虚寒者不宜大量食用冰镇绿豆汤。'
  },
  {
    id: 'summer-red-bean-barley-soup',
    title: '赤小豆薏米汤',
    desc: '健脾祛湿，清淡平和，适合潮湿阴雨天气。',
    image:
      '/images/recommendations/summer-red-bean-barley-soup.jpg',
    tags: [
      '健脾祛湿',
      '清淡平和',
      '雨天食养'
    ],
    seasons: [
      'spring',
      'summer',
      'autumn'
    ],
    solarTerms: [],
    weatherTags: [
      'rain',
      'humid'
    ],
    priority: 10,
    duration: '约70分钟',
    difficulty: '简单',
    ingredients: [
      '赤小豆',
      '薏米',
      '陈皮'
    ],
    suitableFor:
      '阴雨潮湿、身体困重者',
    notice:
      '不宜代替正常饮水，也不宜长期单一食用。'
  },
  {
    id: 'summer-lotus-leaf-porridge',
    title: '荷叶莲子粥',
    desc: '清香消暑，健脾养心，适合暑热天气食用。',
    image:
      '/images/recommendations/summer-lotus-leaf-porridge.jpg',
    tags: [
      '清香消暑',
      '健脾养心',
      '夏季粥品'
    ],
    seasons: ['summer'],
    solarTerms: [
      '芒种',
      '夏至',
      '小暑',
      '大暑'
    ],
    weatherTags: [
      'hot',
      'humid'
    ],
    priority: 8,
    duration: '约50分钟',
    difficulty: '简单',
    ingredients: [
      '荷叶',
      '莲子',
      '大米'
    ],
    suitableFor:
      '暑热食欲不足者',
    notice:
      '荷叶不宜长期、大量食用。'
  },
  {
    id: 'summer-luffa-clam-soup',
    title: '丝瓜蛤蜊汤',
    desc: '清鲜爽口，补充水分，适合夏日清淡饮食。',
    image:
      '/images/recommendations/summer-luffa-clam-soup.jpg',
    tags: [
      '清鲜爽口',
      '补水生津',
      '夏季汤品'
    ],
    seasons: ['summer'],
    solarTerms: SUMMER_TERMS,
    weatherTags: [
      'hot',
      'sunny'
    ],
    priority: 8,
    duration: '约30分钟',
    difficulty: '简单',
    ingredients: [
      '丝瓜',
      '蛤蜊',
      '生姜',
      '葱'
    ],
    suitableFor:
      '夏季口干、食欲一般者',
    notice:
      '海鲜过敏者不宜食用，蛤蜊需充分吐沙。'
  },
  {
    id: 'summer-pumpkin-mung-bean-soup',
    title: '南瓜绿豆汤',
    desc: '清甜绵软，消暑和胃，适合夏季家庭食养。',
    image:
      '/images/recommendations/summer-pumpkin-mung-bean-soup.jpg',
    tags: [
      '消暑和胃',
      '清甜绵软',
      '夏季甜汤'
    ],
    seasons: ['summer'],
    solarTerms: [
      '夏至',
      '小暑',
      '大暑'
    ],
    weatherTags: [
      'hot'
    ],
    priority: 7,
    duration: '约50分钟',
    difficulty: '简单',
    ingredients: [
      '南瓜',
      '绿豆',
      '清水'
    ],
    suitableFor:
      '夏季想吃清淡甜汤者',
    notice:
      '糖代谢异常人群应控制南瓜和糖的用量。'
  },
  {
    id: 'summer-bitter-melon-soybean-rib-soup',
    title: '苦瓜黄豆排骨汤',
    desc: '清爽不腻，补充蛋白质，适合暑热天气。',
    image:
      '/images/recommendations/summer-bitter-melon-soybean-rib-soup.jpg',
    tags: [
      '清爽解腻',
      '营养均衡',
      '暑热汤品'
    ],
    seasons: ['summer'],
    solarTerms: [
      '夏至',
      '小暑',
      '大暑'
    ],
    weatherTags: [
      'hot',
      'humid'
    ],
    priority: 8,
    duration: '约90分钟',
    difficulty: '普通',
    ingredients: [
      '苦瓜',
      '黄豆',
      '排骨',
      '生姜'
    ],
    suitableFor:
      '夏季饮食偏油腻者',
    notice:
      '脾胃虚寒者应控制苦瓜用量。'
  },
  {
    id: 'summer-watermelon-rind-drink',
    title: '西瓜翠衣饮',
    desc: '清爽生津，适合高温天气少量饮用。',
    image:
      '/images/recommendations/summer-watermelon-rind-drink.jpg',
    tags: [
      '清爽生津',
      '夏日饮品',
      '高温食养'
    ],
    seasons: ['summer'],
    solarTerms: [
      '小暑',
      '大暑'
    ],
    weatherTags: [
      'hot',
      'sunny'
    ],
    priority: 8,
    duration: '约20分钟',
    difficulty: '简单',
    ingredients: [
      '西瓜翠衣',
      '冰糖',
      '清水'
    ],
    suitableFor:
      '高温天气口干者',
    notice:
      '西瓜外皮应充分清洗，脾胃虚寒者不宜多饮。'
  },

  /*
   * 秋季食谱
   */
  {
    id: 'autumn-tremella-pear-soup',
    title: '银耳雪梨羹',
    desc: '润肺生津，缓解秋燥，清甜而不滋腻。',
    image:
      '/images/recommendations/autumn-tremella-pear-soup.jpg',
    tags: [
      '润肺生津',
      '滋阴润燥',
      '秋季食养'
    ],
    seasons: ['autumn'],
    solarTerms: AUTUMN_TERMS,
    weatherTags: [
      'dry',
      'cool'
    ],
    priority: 10,
    duration: '约60分钟',
    difficulty: '简单',
    ingredients: [
      '银耳',
      '雪梨',
      '百合',
      '枸杞'
    ],
    suitableFor:
      '秋季口干、咽喉干燥者',
    notice:
      '隔夜银耳羹不建议继续食用。'
  },
  {
    id: 'autumn-lily-lotus-porridge',
    title: '百合莲子粥',
    desc: '清润安和，健脾养心，适合秋季早晚食用。',
    image:
      '/images/recommendations/autumn-lily-lotus-porridge.jpg',
    tags: [
      '清润安和',
      '健脾养心',
      '秋季粥品'
    ],
    seasons: ['autumn'],
    solarTerms: AUTUMN_TERMS,
    weatherTags: [
      'dry',
      'cool'
    ],
    priority: 8,
    duration: '约50分钟',
    difficulty: '简单',
    ingredients: [
      '百合',
      '莲子',
      '大米',
      '红枣'
    ],
    suitableFor:
      '秋季容易烦躁、睡眠一般者',
    notice:
      '食养不能代替睡眠障碍的正规诊治。'
  },
  {
    id: 'autumn-radish-crucian-soup',
    title: '白萝卜鲫鱼汤',
    desc: '鲜美清润，和胃理气，适合秋季家庭汤品。',
    image:
      '/images/recommendations/autumn-radish-crucian-soup.jpg',
    tags: [
      '和胃理气',
      '清润鲜美',
      '秋季汤品'
    ],
    seasons: ['autumn'],
    solarTerms: [
      '白露',
      '秋分',
      '寒露',
      '霜降'
    ],
    weatherTags: [
      'cool',
      'cloudy'
    ],
    priority: 8,
    duration: '约50分钟',
    difficulty: '普通',
    ingredients: [
      '白萝卜',
      '鲫鱼',
      '生姜',
      '葱'
    ],
    suitableFor:
      '秋季胃口欠佳者',
    notice:
      '食用鱼汤时应注意鱼刺。'
  },
  {
    id: 'autumn-honey-pomelo-drink',
    title: '蜂蜜柚子饮',
    desc: '清香润喉，酸甜生津，适合秋季温饮。',
    image:
      '/images/recommendations/autumn-honey-pomelo-drink.jpg',
    tags: [
      '润喉生津',
      '酸甜清香',
      '秋季饮品'
    ],
    seasons: ['autumn'],
    solarTerms: [
      '秋分',
      '寒露',
      '霜降'
    ],
    weatherTags: [
      'dry'
    ],
    priority: 7,
    duration: '约15分钟',
    difficulty: '简单',
    ingredients: [
      '柚子',
      '蜂蜜',
      '温水'
    ],
    suitableFor:
      '秋季咽喉干燥者',
    notice:
      '一岁以下婴幼儿不宜食用蜂蜜。'
  },
  {
    id: 'autumn-yam-rib-soup',
    title: '山药排骨汤',
    desc: '健脾养胃，温润平和，适合深秋气温下降时。',
    image:
      '/images/recommendations/autumn-yam-rib-soup.jpg',
    tags: [
      '健脾养胃',
      '温润平和',
      '深秋食养'
    ],
    seasons: ['autumn'],
    solarTerms: [
      '寒露',
      '霜降'
    ],
    weatherTags: [
      'cool',
      'cold'
    ],
    priority: 8,
    duration: '约90分钟',
    difficulty: '普通',
    ingredients: [
      '山药',
      '排骨',
      '胡萝卜',
      '生姜'
    ],
    suitableFor:
      '深秋脾胃偏弱者',
    notice:
      '处理山药时可佩戴手套，避免皮肤发痒。'
  },
  {
    id: 'autumn-almond-soy-milk',
    title: '杏仁豆浆',
    desc: '细腻温润，补充植物蛋白，适合秋季早餐。',
    image:
      '/images/recommendations/autumn-almond-soy-milk.jpg',
    tags: [
      '温润早餐',
      '植物蛋白',
      '秋季饮品'
    ],
    seasons: ['autumn'],
    solarTerms: AUTUMN_TERMS,
    weatherTags: [
      'dry',
      'cool'
    ],
    priority: 6,
    duration: '约30分钟',
    difficulty: '简单',
    ingredients: [
      '黄豆',
      '甜杏仁',
      '清水'
    ],
    suitableFor:
      '秋季早餐搭配',
    notice:
      '豆浆必须充分煮熟，坚果过敏者不宜食用。'
  },

  /*
   * 冬季食谱
   */
  {
    id: 'winter-angelica-ginger-lamb-soup',
    title: '当归生姜羊肉汤',
    desc: '温中补虚，散寒养血，适合冬日温养。',
    image:
      '/images/recommendations/winter-angelica-ginger-lamb-soup.jpg',
    tags: [
      '温中散寒',
      '补虚养血',
      '冬日温补'
    ],
    seasons: ['winter'],
    solarTerms: WINTER_TERMS,
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 10,
    duration: '约120分钟',
    difficulty: '普通',
    ingredients: [
      '羊肉',
      '当归',
      '生姜',
      '红枣'
    ],
    suitableFor:
      '冬季怕冷、手脚偏凉者',
    notice:
      '体内有明显热象或正在发热时不宜食用。'
  },
  {
    id: 'winter-astragalus-chicken-soup',
    title: '黄芪党参鸡汤',
    desc: '益气健脾，补中养血，适合冬季温和调养。',
    image:
      '/images/recommendations/winter-astragalus-chicken-soup.jpg',
    tags: [
      '益气健脾',
      '补中养血',
      '冬季汤品'
    ],
    seasons: [
      'autumn',
      'winter'
    ],
    solarTerms: WINTER_TERMS,
    weatherTags: [
      'cold',
      'cool'
    ],
    priority: 9,
    duration: '约100分钟',
    difficulty: '普通',
    ingredients: [
      '鸡肉',
      '黄芪',
      '党参',
      '红枣'
    ],
    suitableFor:
      '容易疲劳、气温偏低时',
    notice:
      '感冒发热或炎症急性期不宜盲目进补。'
  },
  {
    id: 'winter-chestnut-yam-porridge',
    title: '栗子山药粥',
    desc: '软糯温和，健脾益肾，适合冬季早餐。',
    image:
      '/images/recommendations/winter-chestnut-yam-porridge.jpg',
    tags: [
      '健脾益肾',
      '软糯温和',
      '冬季早餐'
    ],
    seasons: ['winter'],
    solarTerms: WINTER_TERMS,
    weatherTags: [
      'cold'
    ],
    priority: 8,
    duration: '约50分钟',
    difficulty: '简单',
    ingredients: [
      '栗子',
      '山药',
      '大米'
    ],
    suitableFor:
      '冬季脾胃偏弱者',
    notice:
      '栗子淀粉含量较高，不宜一次食用过多。'
  },
  {
    id: 'winter-black-bean-walnut-porridge',
    title: '黑豆核桃粥',
    desc: '香浓温润，补充蛋白质和坚果营养。',
    image:
      '/images/recommendations/winter-black-bean-walnut-porridge.jpg',
    tags: [
      '香浓温润',
      '黑色食养',
      '冬季粥品'
    ],
    seasons: ['winter'],
    solarTerms: [
      '立冬',
      '小雪',
      '大雪',
      '冬至'
    ],
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 8,
    duration: '约70分钟',
    difficulty: '简单',
    ingredients: [
      '黑豆',
      '核桃',
      '黑米',
      '大米'
    ],
    suitableFor:
      '冬季早餐或晚间少量食用',
    notice:
      '坚果过敏者不宜食用。'
  },
  {
    id: 'winter-radish-beef-stew',
    title: '白萝卜牛腩煲',
    desc: '温暖鲜香，荤素搭配，适合寒冷天气。',
    image:
      '/images/recommendations/winter-radish-beef-stew.jpg',
    tags: [
      '温暖鲜香',
      '荤素搭配',
      '寒冷食养'
    ],
    seasons: ['winter'],
    solarTerms: WINTER_TERMS,
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 9,
    duration: '约120分钟',
    difficulty: '普通',
    ingredients: [
      '牛腩',
      '白萝卜',
      '生姜',
      '香叶'
    ],
    suitableFor:
      '冬季家庭正餐',
    notice:
      '高尿酸或需要限制红肉摄入者应控制食用量。'
  },
  {
    id: 'winter-red-date-longan-ginger-tea',
    title: '红枣桂圆姜茶',
    desc: '温暖甘香，适合冬日气温较低时少量饮用。',
    image:
      '/images/recommendations/winter-red-date-longan-ginger-tea.jpg',
    tags: [
      '温暖驱寒',
      '甘香茶饮',
      '冬日饮品'
    ],
    seasons: ['winter'],
    solarTerms: WINTER_TERMS,
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 8,
    duration: '约20分钟',
    difficulty: '简单',
    ingredients: [
      '红枣',
      '桂圆',
      '生姜',
      '清水'
    ],
    suitableFor:
      '冬季怕冷者',
    notice:
      '含糖量较高，糖代谢异常人群应谨慎饮用。'
  },

  /*
   * 四季通用食谱
   */
  {
    id: 'general-yam-lotus-porridge',
    title: '山药莲子粥',
    desc: '健脾养胃，清润平和，适合四季日常食养。',
    image:
      '/images/recommendations/general-yam-lotus-porridge.jpg',
    tags: [
      '健脾养胃',
      '清润平和',
      '四季食养'
    ],
    seasons: [
      'spring',
      'summer',
      'autumn',
      'winter'
    ],
    solarTerms: [],
    weatherTags: [],
    priority: 4,
    duration: '约50分钟',
    difficulty: '简单',
    ingredients: [
      '山药',
      '莲子',
      '大米'
    ],
    suitableFor:
      '日常脾胃调养',
    notice:
      '食材应充分煮软。'
  },
  {
    id: 'general-millet-pumpkin-porridge',
    title: '小米南瓜粥',
    desc: '软糯易食，温和养胃，适合作为日常早餐。',
    image:
      '/images/recommendations/general-millet-pumpkin-porridge.jpg',
    tags: [
      '温和养胃',
      '软糯易食',
      '日常早餐'
    ],
    seasons: [
      'spring',
      'summer',
      'autumn',
      'winter'
    ],
    solarTerms: [],
    weatherTags: [
      'cool',
      'cold'
    ],
    priority: 5,
    duration: '约40分钟',
    difficulty: '简单',
    ingredients: [
      '小米',
      '南瓜',
      '清水'
    ],
    suitableFor:
      '胃口一般、需要清淡饮食者',
    notice:
      '不能长期仅以粥类代替正常均衡膳食。'
  },
  {
    id: 'general-poria-gorgon-porridge',
    title: '茯苓芡实粥',
    desc: '清淡平和，健脾祛湿，适合潮湿天气。',
    image:
      '/images/recommendations/general-poria-gorgon-porridge.jpg',
    tags: [
      '健脾祛湿',
      '清淡平和',
      '潮湿食养'
    ],
    seasons: [
      'spring',
      'summer',
      'autumn'
    ],
    solarTerms: [],
    weatherTags: [
      'humid',
      'rain'
    ],
    priority: 7,
    duration: '约60分钟',
    difficulty: '简单',
    ingredients: [
      '茯苓',
      '芡实',
      '大米'
    ],
    suitableFor:
      '潮湿天气身体困重者',
    notice:
      '食材较硬，应提前浸泡并充分煮熟。'
  },
  {
    id: 'general-black-sesame-walnut-paste',
    title: '黑芝麻核桃糊',
    desc: '香浓细腻，适合作为早餐或加餐少量食用。',
    image:
      '/images/recommendations/general-black-sesame-walnut-paste.jpg',
    tags: [
      '香浓细腻',
      '坚果食养',
      '日常加餐'
    ],
    seasons: [
      'spring',
      'autumn',
      'winter'
    ],
    solarTerms: [],
    weatherTags: [
      'cool',
      'cold',
      'dry'
    ],
    priority: 6,
    duration: '约25分钟',
    difficulty: '简单',
    ingredients: [
      '黑芝麻',
      '核桃',
      '糯米粉'
    ],
    suitableFor:
      '秋冬季早餐或加餐',
    notice:
      '能量较高，每次不宜食用过多。'
  },
  {
    id: 'general-tomato-tofu-soup',
    title: '番茄豆腐汤',
    desc: '酸甜清爽，营养均衡，适合四季家庭饮食。',
    image:
      '/images/recommendations/general-tomato-tofu-soup.jpg',
    tags: [
      '酸甜清爽',
      '营养均衡',
      '家常汤品'
    ],
    seasons: [
      'spring',
      'summer',
      'autumn',
      'winter'
    ],
    solarTerms: [],
    weatherTags: [
      'hot',
      'cloudy'
    ],
    priority: 5,
    duration: '约25分钟',
    difficulty: '简单',
    ingredients: [
      '番茄',
      '嫩豆腐',
      '鸡蛋',
      '葱'
    ],
    suitableFor:
      '日常清淡饮食',
    notice:
      '对豆制品或鸡蛋过敏者需调整食材。'
  }
]

module.exports = RECOMMENDATIONS