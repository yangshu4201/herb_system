const HERB_IMAGE_BASE = '/images/season-herbs/'

const HERB_IMAGE_ALIAS = {
  'baihe-autumn': 'baihe',
  'shanyao-autumn': 'shanyao',
  'jujube': 'hongzao'
}

function getNodeImage(node) {
  if (!node || node.category !== 'herb') {
    return ''
  }

  const imageName =
    HERB_IMAGE_ALIAS[node.id] ||
    node.id

  return HERB_IMAGE_BASE + imageName + '.jpg'
}

const SEASON_GRAPH_DATA = {
  spring: {
    name: '春季',
    theme: '疏肝醒脾',
    desc: '春主生发，食养宜疏肝理气、醒脾和胃。',
    defaultId: 'chenpi',
    nodes: [
      {
        id: 'chenpi',
        name: '陈皮',
        category: 'herb',
        color: 'green',
        badge: '主推',
        brief: '理气健脾，燥湿化痰，适合春季肝气不舒、脾胃气滞。',
        nature: '性温，味辛、苦，归脾、肺经。',
        effects: ['理气健脾', '燥湿化痰', '醒脾和胃'],
        fits: ['胸闷腹胀', '食欲不振', '脾胃气滞'],
        cautions: '阴虚燥咳、内有实热者不宜多用。'
      },
      {
        id: 'meiguihua',
        name: '玫瑰花',
        category: 'herb',
        color: 'rose',
        badge: '疏肝',
        brief: '疏肝解郁，和血调中，适合情绪郁闷、胸胁不舒。',
        nature: '性温，味甘微苦，归肝、脾经。',
        effects: ['疏肝解郁', '和血调中'],
        fits: ['情绪郁闷', '胁肋不舒'],
        cautions: '孕期及经量较多者慎用。'
      },
      {
        id: 'foshou',
        name: '佛手',
        category: 'herb',
        color: 'gold',
        badge: '理气',
        brief: '疏肝理气，和胃止痛，适合肝胃不和、胸胁胀闷。',
        nature: '性温，味辛苦酸，归肝、脾、胃、肺经。',
        effects: ['疏肝理气', '和胃止痛'],
        fits: ['肝胃不和', '胸胁胀闷'],
        cautions: '气虚无滞者慎用。'
      },
      {
        id: 'shanzha',
        name: '山楂',
        category: 'herb',
        color: 'red',
        badge: '消食',
        brief: '消食化积，活血散瘀，适合食积腹胀、肉食不化。',
        nature: '性微温，味酸甘，归脾、胃、肝经。',
        effects: ['消食化积', '健胃和中'],
        fits: ['食积不化', '肉食积滞'],
        cautions: '胃酸过多者慎用。'
      },
      {
        id: 'fuling',
        name: '茯苓',
        category: 'herb',
        color: 'teal',
        badge: '祛湿',
        brief: '健脾渗湿，宁心安神，适合脾虚湿困、睡眠不安。',
        nature: '性平，味甘淡，归心、脾、肾经。',
        effects: ['健脾渗湿', '宁心安神'],
        fits: ['脾虚湿困', '睡眠不安'],
        cautions: '阴虚津少者不宜大量长期使用。'
      },
      {
        id: 'shanyao',
        name: '山药',
        category: 'herb',
        color: 'ivory',
        badge: '健脾',
        brief: '补脾养胃，生津益肺，适合脾虚食少、乏力。',
        nature: '性平，味甘，归脾、肺、肾经。',
        effects: ['补脾养胃', '生津益肺'],
        fits: ['脾虚食少', '乏力'],
        cautions: '湿盛中满者不宜多食。'
      },
      {
        id: 'jujube',
        name: '红枣',
        category: 'herb',
        color: 'red',
        badge: '养血',
        brief: '补中益气，养血安神，适合气血不足、倦怠。',
        nature: '性温，味甘，归脾、胃、心经。',
        effects: ['补中益气', '养血安神'],
        fits: ['气血不足', '倦怠乏力'],
        cautions: '痰湿、腹胀、血糖异常者慎食。'
      },
      {
        id: 'ganyu',
        name: '肝郁',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '春季情志不畅，易见胸闷、胁胀、易叹息。',
        nature: '体感状态',
        effects: ['疏肝理气'],
        fits: ['胸胁不舒', '情绪郁结'],
        cautions: '症状明显或持续不缓解时应及时就医。'
      },
      {
        id: 'pixu',
        name: '脾虚',
        category: 'state',
        color: 'gray',
        badge: '体质',
        brief: '运化不足，易见食少、腹胀、倦怠。',
        nature: '体质状态',
        effects: ['健脾和中'],
        fits: ['食少乏力', '湿困困倦'],
        cautions: '长期不适需专业辨证。'
      },
      {
        id: 'shiji',
        name: '食积',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '饮食停滞，易见腹胀、嗳气、食后不适。',
        nature: '体感状态',
        effects: ['消食导滞'],
        fits: ['腹胀', '嗳气', '食后不适'],
        cautions: '急性腹痛不可自行处理。'
      },
      {
        id: 'shikun',
        name: '湿困',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '湿气偏重，易见困倦、舌苔厚腻。',
        nature: '体感状态',
        effects: ['健脾祛湿'],
        fits: ['困重', '纳差', '苔腻'],
        cautions: '湿热明显者需区别处理。'
      }
    ],
    relations: [
      ['chenpi', 'meiguihua', '疏肝'],
      ['chenpi', 'foshou', '理气'],
      ['chenpi', 'shanzha', '消食'],
      ['chenpi', 'fuling', '健脾'],
      ['chenpi', 'shanyao', '醒脾'],
      ['meiguihua', 'ganyu', '主治'],
      ['foshou', 'ganyu', '相须'],
      ['shanzha', 'shiji', '主治'],
      ['fuling', 'shikun', '祛湿'],
      ['fuling', 'pixu', '适配'],
      ['shanyao', 'pixu', '主治'],
      ['jujube', 'pixu', '补益'],
      ['shanyao', 'jujube', '气血'],
      ['foshou', 'shanzha', '和胃'],
      ['meiguihua', 'foshou', '同调'],
      ['fuling', 'shanyao', '脾湿']
    ]
  },

  summer: {
    name: '夏季',
    theme: '清心祛暑',
    desc: '夏主炎热，食养宜清暑化湿、养心安神。',
    defaultId: 'lianzi',
    nodes: [
      {
        id: 'lianzi',
        name: '莲子',
        category: 'herb',
        color: 'green',
        badge: '主推',
        brief: '补脾止泻，养心安神，适合心烦少寐、暑湿困脾。',
        nature: '性平，味甘涩，归脾、肾、心经。',
        effects: ['养心安神', '补脾止泻', '益肾固精'],
        fits: ['心烦失眠', '脾虚久泻', '暑湿困倦'],
        cautions: '大便干结者不宜多食。'
      },
      {
        id: 'baihe',
        name: '百合',
        category: 'herb',
        color: 'gold',
        badge: '安神',
        brief: '养阴润肺，清心安神，适合心烦、失眠、阴虚燥咳。',
        nature: '性微寒，味甘，归心、肺经。',
        effects: ['清心安神', '润肺养阴'],
        fits: ['心烦', '失眠', '阴虚燥咳'],
        cautions: '风寒咳嗽、脾胃虚寒者慎用。'
      },
      {
        id: 'lvdou',
        name: '绿豆',
        category: 'herb',
        color: 'teal',
        badge: '清暑',
        brief: '清热解暑，利水消肿，适合暑热烦渴、咽干口渴。',
        nature: '性寒，味甘，归心、胃经。',
        effects: ['清热解暑', '利水消肿'],
        fits: ['暑热烦渴', '咽干口渴'],
        cautions: '脾胃虚寒、腹泻者慎用。'
      },
      {
        id: 'yimi',
        name: '薏米',
        category: 'herb',
        color: 'ivory',
        badge: '祛湿',
        brief: '利水渗湿，健脾止泻，适合湿重困倦、脾虚湿困。',
        nature: '性凉，味甘淡，归脾、胃、肺经。',
        effects: ['利水渗湿', '健脾祛湿'],
        fits: ['湿重困倦', '水肿', '脾虚湿困'],
        cautions: '孕期慎用，体寒者不宜多食。'
      },
      {
        id: 'heye',
        name: '荷叶',
        category: 'herb',
        color: 'green',
        badge: '化湿',
        brief: '清暑化湿，升发清阳，适合暑湿困脾、头重困倦。',
        nature: '性平，味苦，归肝、脾、胃经。',
        effects: ['清暑化湿', '升清醒脾'],
        fits: ['暑湿困脾', '头重困倦'],
        cautions: '气血虚弱者不宜大量使用。'
      },
      {
        id: 'donggua',
        name: '冬瓜',
        category: 'herb',
        color: 'teal',
        badge: '利水',
        brief: '清热利水，消暑生津，适合暑热口渴、水湿偏重。',
        nature: '性凉，味甘淡。',
        effects: ['清热利水', '消暑生津'],
        fits: ['暑热口渴', '水湿困重'],
        cautions: '脾胃虚寒者慎食。'
      },
      {
        id: 'sangye',
        name: '桑叶',
        category: 'herb',
        color: 'green',
        badge: '清润',
        brief: '疏风清热，清肺润燥，适合夏末燥热、目涩。',
        nature: '性寒，味甘苦，归肺、肝经。',
        effects: ['疏风清热', '清肺润燥'],
        fits: ['目涩', '燥热', '咽干'],
        cautions: '脾胃虚寒者慎用。'
      },
      {
        id: 'xin-fan',
        name: '心烦',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '夏季暑热扰心，易见烦躁、睡眠不安。',
        nature: '体感状态',
        effects: ['清心除烦'],
        fits: ['烦热', '口干', '心神不宁'],
        cautions: '持续失眠需专业评估。'
      },
      {
        id: 'shushi',
        name: '暑湿',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '暑热夹湿，易见困重、纳差、头昏。',
        nature: '体感状态',
        effects: ['清暑祛湿'],
        fits: ['身重困倦', '胃口差', '汗多口渴'],
        cautions: '高热或严重不适应及时就医。'
      },
      {
        id: 'shimian',
        name: '失眠',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '心神不宁，夜间入睡困难，多梦易醒。',
        nature: '体感状态',
        effects: ['养心安神'],
        fits: ['心烦少寐', '多梦易醒'],
        cautions: '长期失眠应就医排查。'
      },
      {
        id: 'pixu-summer',
        name: '脾虚',
        category: 'state',
        color: 'gray',
        badge: '体质',
        brief: '暑湿伤脾，易见食少、腹泻、乏力。',
        nature: '体质状态',
        effects: ['健脾祛湿'],
        fits: ['食少', '腹泻', '困倦'],
        cautions: '腹泻明显时应注意补液并就医。'
      }
    ],
    relations: [
      ['lianzi', 'baihe', '清心'],
      ['lianzi', 'lvdou', '解暑'],
      ['lianzi', 'yimi', '健脾'],
      ['lianzi', 'heye', '化湿'],
      ['lianzi', 'shimian', '主治'],
      ['baihe', 'xin-fan', '主治'],
      ['baihe', 'shimian', '安神'],
      ['lvdou', 'shushi', '清暑'],
      ['yimi', 'pixu-summer', '祛湿'],
      ['heye', 'shushi', '适配'],
      ['donggua', 'shushi', '利水'],
      ['lvdou', 'donggua', '清暑'],
      ['yimi', 'donggua', '渗湿'],
      ['sangye', 'xin-fan', '清热'],
      ['sangye', 'baihe', '清润'],
      ['heye', 'donggua', '清利'],
      ['baihe', 'lianzi', '相须']
    ]
  },

  autumn: {
    name: '秋季',
    theme: '润肺养阴',
    desc: '秋主燥，食养宜养阴润肺、生津安神。',
    defaultId: 'baihe-autumn',
    nodes: [
      {
        id: 'baihe-autumn',
        name: '百合',
        category: 'herb',
        color: 'gold',
        badge: '主推',
        brief: '养阴润肺，清心安神，适合秋燥干咳、咽干口渴。',
        nature: '性微寒，味甘，归心、肺经。',
        effects: ['润肺养阴', '清心安神'],
        fits: ['秋燥干咳', '咽干口渴', '心烦失眠'],
        cautions: '风寒咳嗽、脾胃虚寒者慎用。'
      },
      {
        id: 'yiner',
        name: '银耳',
        category: 'herb',
        color: 'ivory',
        badge: '润燥',
        brief: '滋阴润燥，养胃生津，适合口干、皮肤干燥。',
        nature: '性平，味甘淡。',
        effects: ['滋阴润燥', '养胃生津'],
        fits: ['口干', '皮肤干燥'],
        cautions: '痰湿偏重者不宜多食甜润之品。'
      },
      {
        id: 'xueli',
        name: '雪梨',
        category: 'herb',
        color: 'teal',
        badge: '润肺',
        brief: '润肺生津，清热化痰，适合咽干、干咳、口渴。',
        nature: '性凉，味甘微酸。',
        effects: ['润肺生津', '清热化痰'],
        fits: ['咽干', '干咳', '口渴'],
        cautions: '脾胃虚寒者慎食生冷。'
      },
      {
        id: 'maidong',
        name: '麦冬',
        category: 'herb',
        color: 'green',
        badge: '养阴',
        brief: '养阴生津，润肺清心，适合口干咽燥、心烦。',
        nature: '性微寒，味甘微苦，归心、肺、胃经。',
        effects: ['养阴生津', '润肺清心'],
        fits: ['口干咽燥', '心烦'],
        cautions: '脾胃虚寒泄泻者慎用。'
      },
      {
        id: 'shanyao-autumn',
        name: '山药',
        category: 'herb',
        color: 'ivory',
        badge: '肺脾',
        brief: '补脾养胃，生津益肺，适合肺脾两虚、食少乏力。',
        nature: '性平，味甘，归脾、肺、肾经。',
        effects: ['补脾养胃', '生津益肺'],
        fits: ['肺脾两虚', '食少乏力'],
        cautions: '湿盛中满者不宜多食。'
      },
      {
        id: 'luohanguo',
        name: '罗汉果',
        category: 'herb',
        color: 'red',
        badge: '利咽',
        brief: '清热润肺，利咽开音，适合咽干声哑。',
        nature: '性凉，味甘。',
        effects: ['清热润肺', '利咽开音'],
        fits: ['咽干', '声音嘶哑'],
        cautions: '脾胃虚寒者慎用。'
      },
      {
        id: 'ganke',
        name: '干咳',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '秋燥伤肺，常见干咳少痰、咽喉干痒。',
        nature: '体感状态',
        effects: ['润肺止咳'],
        fits: ['干咳', '咽痒', '少痰'],
        cautions: '咳嗽加重或发热应就医。'
      },
      {
        id: 'yangan',
        name: '咽干',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '津液不足，咽喉干燥不适。',
        nature: '体感状态',
        effects: ['养阴生津'],
        fits: ['咽干', '口渴'],
        cautions: '急性咽痛需区别感染因素。'
      },
      {
        id: 'pigan',
        name: '皮干',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '秋季燥气偏盛，皮肤易干。',
        nature: '体感状态',
        effects: ['滋阴润燥'],
        fits: ['皮肤干燥', '口唇干裂'],
        cautions: '皮疹瘙痒明显需就医。'
      },
      {
        id: 'qiufan',
        name: '心烦',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '阴津不足，心神易不安。',
        nature: '体感状态',
        effects: ['清心安神'],
        fits: ['烦躁', '睡眠浅'],
        cautions: '持续焦虑或失眠应专业评估。'
      }
    ],
    relations: [
      ['baihe-autumn', 'yiner', '润燥'],
      ['baihe-autumn', 'xueli', '润肺'],
      ['baihe-autumn', 'maidong', '养阴'],
      ['baihe-autumn', 'shanyao-autumn', '肺脾'],
      ['xueli', 'ganke', '主治'],
      ['maidong', 'yangan', '生津'],
      ['yiner', 'pigan', '适配'],
      ['baihe-autumn', 'qiufan', '清心'],
      ['shanyao-autumn', 'ganke', '佐助'],
      ['baihe-autumn', 'ganke', '主治'],
      ['xueli', 'baihe-autumn', '相须'],
      ['maidong', 'baihe-autumn', '清润'],
      ['luohanguo', 'yangan', '利咽'],
      ['luohanguo', 'xueli', '润喉'],
      ['yiner', 'maidong', '生津']
    ]
  },

  winter: {
    name: '冬季',
    theme: '温补固本',
    desc: '冬主收藏，食养宜健脾补肾、温养固本。',
    defaultId: 'shanyao',
    nodes: [
      {
        id: 'shanyao',
        name: '山药',
        category: 'herb',
        color: 'green',
        badge: '主推',
        brief: '补脾养胃，生津益肺，补肾涩精，适合冬季脾肾不足。',
        nature: '性平，味甘，归脾、肺、肾经。',
        effects: ['健脾益气', '补肾固本', '养肺生津'],
        fits: ['脾虚食少', '久泻乏力', '肾气不足'],
        cautions: '湿盛中满、积滞者不宜多食。'
      },
      {
        id: 'gouqi',
        name: '枸杞',
        category: 'herb',
        color: 'red',
        badge: '肝肾',
        brief: '滋补肝肾，益精明目，适合腰膝酸软、眼干。',
        nature: '性平，味甘，归肝、肾经。',
        effects: ['滋补肝肾', '益精明目'],
        fits: ['腰膝酸软', '眼干'],
        cautions: '外感发热、腹泻者慎用。'
      },
      {
        id: 'hongzao',
        name: '红枣',
        category: 'herb',
        color: 'red',
        badge: '气血',
        brief: '补中益气，养血安神，适合气血不足、乏力。',
        nature: '性温，味甘，归脾、胃、心经。',
        effects: ['补中益气', '养血安神'],
        fits: ['气血不足', '乏力'],
        cautions: '痰湿、腹胀、血糖异常者慎食。'
      },
      {
        id: 'qianshi',
        name: '芡实',
        category: 'herb',
        color: 'gold',
        badge: '固本',
        brief: '益肾固精，补脾止泻，适合脾肾两虚、久泻。',
        nature: '性平，味甘涩，归脾、肾经。',
        effects: ['益肾固精', '补脾止泻'],
        fits: ['脾肾两虚', '久泻'],
        cautions: '大便秘结者不宜多食。'
      },
      {
        id: 'heizhima',
        name: '黑芝麻',
        category: 'herb',
        color: 'dark',
        badge: '润养',
        brief: '补肝肾，益精血，润肠燥。',
        nature: '性平，味甘，归肝、肾、大肠经。',
        effects: ['补肝肾', '益精血', '润燥'],
        fits: ['肝肾不足', '头发干枯', '肠燥'],
        cautions: '便溏腹泻者慎食。'
      },
      {
        id: 'longyan',
        name: '龙眼',
        category: 'herb',
        color: 'gold',
        badge: '养心',
        brief: '补益心脾，养血安神，适合心脾两虚、健忘少寐。',
        nature: '性温，味甘，归心、脾经。',
        effects: ['补益心脾', '养血安神'],
        fits: ['心悸健忘', '睡眠不安'],
        cautions: '内有痰火、湿热者慎食。'
      },
      {
        id: 'weihan',
        name: '畏寒',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '冬季阳气不足，易见怕冷、手足凉。',
        nature: '体感状态',
        effects: ['温养固本'],
        fits: ['怕冷', '手足不温'],
        cautions: '明显畏寒乏力需专业辨证。'
      },
      {
        id: 'pixu-winter',
        name: '脾虚',
        category: 'state',
        color: 'gray',
        badge: '体质',
        brief: '脾气不足，易见食少、腹胀、便溏。',
        nature: '体质状态',
        effects: ['健脾益气'],
        fits: ['食少', '乏力', '便溏'],
        cautions: '长期消化不良需就医。'
      },
      {
        id: 'shenxu',
        name: '肾虚',
        category: 'state',
        color: 'gray',
        badge: '体质',
        brief: '肾气不足，易见腰膝酸软、疲倦。',
        nature: '体质状态',
        effects: ['补肾固本'],
        fits: ['腰膝酸软', '疲乏'],
        cautions: '需结合具体证型辨别。'
      },
      {
        id: 'fali',
        name: '乏力',
        category: 'state',
        color: 'gray',
        badge: '体感',
        brief: '气血不足或脾肾亏虚时常见。',
        nature: '体感状态',
        effects: ['益气养血'],
        fits: ['疲倦', '精神不足'],
        cautions: '长期乏力需排查基础疾病。'
      }
    ],
    relations: [
      ['shanyao', 'gouqi', '肝肾'],
      ['shanyao', 'hongzao', '气血'],
      ['shanyao', 'qianshi', '固本'],
      ['shanyao', 'heizhima', '润养'],
      ['gouqi', 'shenxu', '主治'],
      ['hongzao', 'fali', '补益'],
      ['qianshi', 'pixu-winter', '止泻'],
      ['shanyao', 'pixu-winter', '主治'],
      ['shanyao', 'weihan', '适配'],
      ['heizhima', 'fali', '佐助'],
      ['qianshi', 'shanyao', '相须'],
      ['gouqi', 'heizhima', '补肾'],
      ['longyan', 'fali', '补气'],
      ['longyan', 'hongzao', '养血'],
      ['longyan', 'shanyao', '心脾']
    ]
  }
}

const POSITIONS = [
  { x: 50, y: 8, size: 'small' },
  { x: 68, y: 17, size: 'medium' },
  { x: 80, y: 35, size: 'small' },
  { x: 70, y: 56, size: 'medium' },
  { x: 54, y: 70, size: 'small' },
  { x: 32, y: 60, size: 'medium' },
  { x: 20, y: 40, size: 'small' },
  { x: 31, y: 22, size: 'medium' },
  { x: 44, y: 16, size: 'small' },
  { x: 42, y: 72, size: 'small' }
]

function getCurrentSeason() {
  const month = new Date().getMonth() + 1

  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'

  return 'winter'
}

function mapNodes(nodes) {
  const map = {}

  nodes.forEach(function(node) {
    map[node.id] = node
  })

  return map
}

function getRelatedIds(relations, centerId) {
  const ids = []

  relations.forEach(function(item) {
    if (item[0] === centerId && ids.indexOf(item[1]) < 0) {
      ids.push(item[1])
    }

    if (item[1] === centerId && ids.indexOf(item[0]) < 0) {
      ids.push(item[0])
    }
  })

  return ids
}

function hasRelation(relations, a, b) {
  return relations.some(function(item) {
    return (
      item[0] === a && item[1] === b
    ) || (
      item[0] === b && item[1] === a
    )
  })
}

function getRelationLabel(relations, a, b) {
  const relation = relations.find(function(item) {
    return (
      item[0] === a && item[1] === b
    ) || (
      item[0] === b && item[1] === a
    )
  })

  return relation ? relation[2] : '适配'
}

function makeEdge(from, to, label, index, weak) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const width = Math.sqrt(dx * dx + dy * dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI

  return {
    id: 'edge_' + index + '_' + from.id + '_' + to.id,
    left: from.x,
    top: from.y,
    width: width,
    angle: angle,
    label: label,
    labelLeft: (from.x + to.x) / 2,
    labelTop: (from.y + to.y) / 2,
    weak: !!weak
  }
}

Page({
  data: {
    seasonKey: 'summer',
    seasonData: {},
    selectedId: '',
    selectedNode: {},
    displayNodes: [],
    displayEdges: [],
    graphChanging: false,
    showSeasonPanel: false,
    seasonOptions: [
      { key: 'spring', name: '春' },
      { key: 'summer', name: '夏' },
      { key: 'autumn', name: '秋' },
      { key: 'winter', name: '冬' }
    ]
  },

  onLoad(options) {
    const seasonKey = options && options.season && options.season !== 'auto'
      ? options.season
      : getCurrentSeason()

    const seasonData = SEASON_GRAPH_DATA[seasonKey] || SEASON_GRAPH_DATA[getCurrentSeason()]

    this.renderGraph(seasonKey, seasonData.defaultId, true)
  },

  renderGraph(seasonKey, centerId, firstLoad) {
    const safeSeason = SEASON_GRAPH_DATA[seasonKey] ? seasonKey : getCurrentSeason()
    const seasonData = SEASON_GRAPH_DATA[safeSeason]
    const nodeMap = mapNodes(seasonData.nodes)
    const centerNode = nodeMap[centerId] || nodeMap[seasonData.defaultId]
    const relatedIds = getRelatedIds(seasonData.relations, centerNode.id)

    const relatedNodes = relatedIds
      .map(function(id) {
        return nodeMap[id]
      })
      .filter(Boolean)
      .sort(function(a, b) {
        const rankA = a.category === 'herb' ? 0 : 1
        const rankB = b.category === 'herb' ? 0 : 1

        if (rankA !== rankB) return rankA - rankB

        return a.name.length - b.name.length
      })
      .slice(0, POSITIONS.length)

    const displayNodes = [{
      id: centerNode.id,
      name: centerNode.name,
      category: centerNode.category,
      color: centerNode.color,
      badge: centerNode.badge,
      role: 'center',
      x: 50,
      y: 40
    }]

    relatedNodes.forEach(function(node, index) {
      const pos = POSITIONS[index]

      displayNodes.push({
        id: node.id,
        name: node.name,
        category: node.category,
        color: node.color,
        badge: node.badge,
        role: pos.size,
        x: pos.x,
        y: pos.y
      })
    })

    const displayEdges = []
    const centerDisplay = displayNodes[0]

    relatedNodes.forEach(function(node, index) {
      const target = displayNodes.find(function(item) {
        return item.id === node.id
      })

      displayEdges.push(
        makeEdge(
          centerDisplay,
          target,
          getRelationLabel(seasonData.relations, centerNode.id, node.id),
          index,
          false
        )
      )
    })

    relatedNodes.forEach(function(a, aIndex) {
      relatedNodes.forEach(function(b, bIndex) {
        if (bIndex <= aIndex) return
        if (!hasRelation(seasonData.relations, a.id, b.id)) return

        const from = displayNodes.find(function(item) {
          return item.id === a.id
        })

        const to = displayNodes.find(function(item) {
          return item.id === b.id
        })

        displayEdges.push(
          makeEdge(
            from,
            to,
            getRelationLabel(seasonData.relations, a.id, b.id),
            displayEdges.length,
            true
          )
        )
      })
    })

    const selectedNode = Object.assign(
      {},
      centerNode,
      {
        image: getNodeImage(centerNode)
      }
    )
    
    const nextData = {
      seasonKey: safeSeason,
      seasonData: seasonData,
      selectedId: centerNode.id,
      selectedNode: selectedNode,
      displayNodes: displayNodes,
      displayEdges: displayEdges,
      showSeasonPanel: false
    }

    if (firstLoad) {
      nextData.graphChanging = true
      this.setData(nextData)

      setTimeout(() => {
        this.setData({
          graphChanging: false
        })
      }, 620)

      return
    }

    this.setData({
      graphChanging: true
    })

    setTimeout(() => {
      this.setData(nextData)

      setTimeout(() => {
        this.setData({
          graphChanging: false
        })
      }, 620)
    }, 120)
  },

  selectNode(event) {
    const id = event.currentTarget.dataset.id

    if (!id || id === this.data.selectedId) {
      return
    }

    this.renderGraph(this.data.seasonKey, id, false)
  },

  changeSeason(event) {
    const key = event.currentTarget.dataset.key
    const seasonData = SEASON_GRAPH_DATA[key]

    if (!seasonData) {
      return
    }

    this.renderGraph(key, seasonData.defaultId, false)
  },

  toggleSeasonPanel() {
    this.setData({
      showSeasonPanel: !this.data.showSeasonPanel
    })
  },

  onHerbImageError() {
    this.setData({
      'selectedNode.image': ''
    })
  },

  goBack() {
    const pages = getCurrentPages()

    if (pages.length > 1) {
      wx.navigateBack()
      return
    }

    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
