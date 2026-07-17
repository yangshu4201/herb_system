/*
 * 膳安录——今日典籍食养库
 *
 * 共32条：
 * 1. 通用食养原则：8条
 * 2. 二十四节气食养：24条
 *
 * 说明：
 * content 为适合小程序展示的现代汉语转述，
 * 并非直接照抄典籍原文。
 */

const ALL_SEASONS = [
  'spring',
  'summer',
  'autumn',
  'winter'
]

const CLASSIC_DAILY_TIPS = [
  /*
   * =========================
   * 一、四季通用食养原则
   * =========================
   */

  {
    id: 'classic-general-balanced-diet',
    category: 'general',
    content:
      '日常饮食宜以谷物为基础，配合果品、蔬菜和适量肉食，使食物种类相互补充，不宜长期偏食一种。',
    source:
      '《黄帝内经·素问·脏气法时论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '脏气法时论',
    basis:
      '依据谷、果、畜、菜相互配合，以补充精气的饮食原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 8
  },

  {
    id: 'classic-general-moderation',
    category: 'general',
    content:
      '食养首先在于有节：定时进食、不过饥、不过饱，同时保持规律作息，比盲目进补更重要。',
    source:
      '《黄帝内经·素问·上古天真论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '上古天真论',
    basis:
      '依据饮食有节、起居有常的养生原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 9
  },

  {
    id: 'classic-general-five-flavours',
    category: 'general',
    content:
      '酸、苦、甘、辛、咸五味应当协调搭配。即使是喜爱的食物，也不宜长期大量食用。',
    source:
      '《饮膳正要·五味偏走》',
    sourceBook: '饮膳正要',
    sourceChapter: '五味偏走',
    basis:
      '依据五味调和而不可过量，过多容易产生不适的原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 9
  },

  {
    id: 'classic-general-simple-meals',
    category: 'general',
    content:
      '日常饭菜宜简洁适量，食材不必过度繁杂。选择适合自己的食物，比一味追求珍贵食材更重要。',
    source:
      '《备急千金要方·食治方》',
    sourceBook: '备急千金要方',
    sourceChapter: '食治方',
    basis:
      '依据饮食不宜过杂、菜肴务求简少的原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 8
  },

  {
    id: 'classic-general-food-first',
    category: 'general',
    content:
      '身体状态平稳时，应先从规律饮食和生活习惯入手，不宜把药物或滋补品当作普通食品长期使用。',
    source:
      '《备急千金要方·食治方》',
    sourceBook: '备急千金要方',
    sourceChapter: '食治方',
    basis:
      '依据食以养身、药以救疾，身体平和时重在调养的原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 8
  },

  {
    id: 'classic-general-avoid-overeating',
    category: 'general',
    content:
      '进食应当留有余地，避免因为贪味而连续多餐或一次吃得过饱，以免增加脾胃负担。',
    source:
      '《备急千金要方·食治方》',
    sourceBook: '备急千金要方',
    sourceChapter: '食治方',
    basis:
      '依据凡常饮食宜节俭，避免贪味多餐和临盘大饱的原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 10
  },

  {
    id: 'classic-general-no-late-meal',
    category: 'general',
    content:
      '晚间不宜过迟进食，尤其不宜在临睡前吃得过多。夜间饮食应当比白天更加清淡。',
    source:
      '《太清道林摄生论》',
    sourceBook: '太清道林摄生论',
    sourceChapter: '饮食养生',
    basis:
      '依据夜间不宜进食过晚的摄生原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 9
  },

  {
    id: 'classic-general-walk-after-meal',
    category: 'general',
    content:
      '饭后可稍作休息并缓慢行走，帮助身体舒展；不宜刚吃饱便剧烈运动、奔跑或立即躺下。',
    source:
      '《太清道林摄生论》',
    sourceBook: '太清道林摄生论',
    sourceChapter: '饮食养生',
    basis:
      '依据食后缓步、不使食物停滞的摄生原则。',
    seasons: ALL_SEASONS,
    solarTerms: [],
    weatherTags: [],
    priority: 9
  },

  /*
   * =========================
   * 二、春季六节气
   * =========================
   */

  {
    id: 'classic-lichun',
    category: 'solar-term',
    content:
      '立春宜顺应生发之气，早起后适度舒展、缓步活动。饮食宜清和，不宜一味辛热厚重。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·四时所宜》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、四时所宜',
    basis:
      '依据春季舒展生发，以及春气渐温、不可一味温热的原则。',
    seasons: ['spring'],
    solarTerms: ['立春'],
    weatherTags: [
      'cool',
      'sunny'
    ],
    priority: 10
  },

  {
    id: 'classic-yushui',
    category: 'solar-term',
    content:
      '雨水时节天气渐暖，饮食宜谷物与时蔬搭配，少食过于温燥、油腻和过咸之品。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据春气温和，饮食不宜过度温热的原则。',
    seasons: ['spring'],
    solarTerms: ['雨水'],
    weatherTags: [
      'rain',
      'humid',
      'cool'
    ],
    priority: 10
  },

  {
    id: 'classic-jingzhe',
    category: 'solar-term',
    content:
      '惊蛰万物渐动，宜减少久坐，选择散步、舒展等轻缓活动；饭食仍以简少适量为宜。',
    source:
      '《黄帝内经·素问·四气调神大论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '四气调神大论',
    basis:
      '依据春日早起、缓行，使身心舒展生发的原则。',
    seasons: ['spring'],
    solarTerms: ['惊蛰'],
    weatherTags: [
      'cloudy',
      'rain',
      'cool'
    ],
    priority: 10
  },

  {
    id: 'classic-chunfen',
    category: 'solar-term',
    content:
      '春分昼夜相近，食养宜取平衡：五味不过偏，谷物、果蔬和适量蛋白质合理搭配。',
    source:
      '《黄帝内经·素问·脏气法时论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '脏气法时论',
    basis:
      '依据谷、果、畜、菜配合及五味各有所宜的原则。',
    seasons: ['spring'],
    solarTerms: ['春分'],
    weatherTags: [
      'sunny',
      'cloudy'
    ],
    priority: 10
  },

  {
    id: 'classic-qingming',
    category: 'solar-term',
    content:
      '清明时节宜多接触自然、舒缓行走。饮食以新鲜时蔬和谷物为主，少食过度温补和肥厚之品。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·四时所宜》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、四时所宜',
    basis:
      '依据春季缓步养生及饮食不可一味温热的原则。',
    seasons: ['spring'],
    solarTerms: ['清明'],
    weatherTags: [
      'sunny',
      'rain'
    ],
    priority: 10
  },

  {
    id: 'classic-guyu',
    category: 'solar-term',
    content:
      '谷雨已近暮春，气温升高、雨水增多，饮食宜清淡有节，避免连续食用辛热、油炸和过甜食物。',
    source:
      '《饮膳正要·四时所宜》《饮膳正要·五味偏走》',
    sourceBook: '饮膳正要',
    sourceChapter:
      '四时所宜、五味偏走',
    basis:
      '依据春季不可偏于温热，以及五味不可过量的原则。',
    seasons: ['spring'],
    solarTerms: ['谷雨'],
    weatherTags: [
      'rain',
      'humid',
      'warm'
    ],
    priority: 10
  },

  /*
   * =========================
   * 三、夏季六节气
   * =========================
   */

  {
    id: 'classic-lixia',
    category: 'solar-term',
    content:
      '立夏以后昼长夜短，可适当早起，保持心情舒展。饮食宜清淡规律，避免因天气炎热而暴饮暴食。',
    source:
      '《黄帝内经·素问·四气调神大论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '四气调神大论',
    basis:
      '依据夏季顺应日照、情志舒畅及养长的原则。',
    seasons: ['summer'],
    solarTerms: ['立夏'],
    weatherTags: [
      'warm',
      'sunny'
    ],
    priority: 10
  },

  {
    id: 'classic-xiaoman',
    category: 'solar-term',
    content:
      '小满渐热渐湿，可适量选择豆类、谷物和清淡蔬菜，少食肥腻厚重，以免进食后更加困倦。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据夏气热，饮食可适量选择豆类以调和暑热的原则。',
    seasons: ['summer'],
    solarTerms: ['小满'],
    weatherTags: [
      'hot',
      'humid',
      'rain'
    ],
    priority: 10
  },

  {
    id: 'classic-mangzhong',
    category: 'solar-term',
    content:
      '芒种农事繁忙，更应保持三餐有时。饭食宜简洁适量，不可因为劳累而一次进食过多。',
    source:
      '《黄帝内经·上古天真论》《备急千金要方·食治方》',
    sourceBook:
      '黄帝内经、备急千金要方',
    sourceChapter:
      '上古天真论、食治方',
    basis:
      '依据饮食有节，以及常食简少、不可过饱的原则。',
    seasons: ['summer'],
    solarTerms: ['芒种'],
    weatherTags: [
      'hot',
      'humid'
    ],
    priority: 10
  },

  {
    id: 'classic-xiazhi',
    category: 'solar-term',
    content:
      '夏至后暑热加重，宜减少肥腻酥厚之品，正餐保持七八分饱，可多采用蒸、煮、炖等清淡做法。',
    source:
      '《备急千金要方·食治方》',
    sourceBook: '备急千金要方',
    sourceChapter: '食治方',
    basis:
      '依据夏至以后至秋分期间应谨慎食用肥腻厚重食物的原则。',
    seasons: ['summer'],
    solarTerms: ['夏至'],
    weatherTags: [
      'hot',
      'humid',
      'sunny'
    ],
    priority: 11
  },

  {
    id: 'classic-xiaoshu',
    category: 'solar-term',
    content:
      '小暑天气炎热，可适量选择豆类和谷物，饭菜宜少油少腻；不可因为天气热而长期以冷饮代替正餐。',
    source:
      '《饮膳正要·四时所宜》《备急千金要方·食治方》',
    sourceBook:
      '饮膳正要、备急千金要方',
    sourceChapter:
      '四时所宜、食治方',
    basis:
      '依据夏季宜食豆类调和暑热，并避免春夏贪冷过度的原则。',
    seasons: ['summer'],
    solarTerms: ['小暑'],
    weatherTags: [
      'hot',
      'sunny'
    ],
    priority: 11
  },

  {
    id: 'classic-dashu',
    category: 'solar-term',
    content:
      '大暑饮食尤其要有节，宜清淡、少量、多样。口渴时应规律饮水，不宜一次大量进食冰冷食物。',
    source:
      '《备急千金要方·食治方》《黄帝内经·上古天真论》',
    sourceBook:
      '备急千金要方、黄帝内经',
    sourceChapter:
      '食治方、上古天真论',
    basis:
      '依据春夏不可取冷太过，以及饮食有节的原则。',
    seasons: ['summer'],
    solarTerms: ['大暑'],
    weatherTags: [
      'hot',
      'humid',
      'sunny'
    ],
    priority: 11
  },

  /*
   * =========================
   * 四、秋季六节气
   * =========================
   */

  {
    id: 'classic-liqiu',
    category: 'solar-term',
    content:
      '立秋之后宜逐渐调整作息，早睡早起，保持情绪安宁。饮食可由清暑逐步转为清润，但不宜突然大补。',
    source:
      '《黄帝内经·素问·四气调神大论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '四气调神大论',
    basis:
      '依据秋季收敛神气、早卧早起的养收原则。',
    seasons: ['autumn'],
    solarTerms: ['立秋'],
    weatherTags: [
      'hot',
      'dry'
    ],
    priority: 10
  },

  {
    id: 'classic-chushu',
    category: 'solar-term',
    content:
      '处暑虽暑气渐退，仍不宜贪食寒凉。饮食可选择温和清润的熟食，避免骤然增加油腻滋补。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据秋季气候渐燥，不宜过食寒凉的原则。',
    seasons: ['autumn'],
    solarTerms: ['处暑'],
    weatherTags: [
      'hot',
      'dry',
      'cool'
    ],
    priority: 10
  },

  {
    id: 'classic-bailu',
    category: 'solar-term',
    content:
      '白露后燥意渐显，可适量选择芝麻、谷物、梨类等清润食材，同时注意不过甜、不过量。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据秋气燥，饮食宜取甘润食材以调和秋燥的原则。',
    seasons: ['autumn'],
    solarTerms: ['白露'],
    weatherTags: [
      'dry',
      'cool'
    ],
    priority: 11
  },

  {
    id: 'classic-qiufen',
    category: 'solar-term',
    content:
      '秋分食养宜平和收敛，五味不过偏，清润食材与谷物、蔬菜合理搭配，不宜过寒或过热。',
    source:
      '《黄帝内经·脏气法时论》《饮膳正要·五味偏走》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '脏气法时论、五味偏走',
    basis:
      '依据五味调和、谷果畜菜相配的原则。',
    seasons: ['autumn'],
    solarTerms: ['秋分'],
    weatherTags: [
      'dry',
      'cool'
    ],
    priority: 10
  },

  {
    id: 'classic-hanlu',
    category: 'solar-term',
    content:
      '寒露气温下降，饮食宜以温热熟食为主，少食冰冷生食，并注意早晚及时增加衣物。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据秋季不宜寒凉饮食，并应顺应气温变化的原则。',
    seasons: ['autumn'],
    solarTerms: ['寒露'],
    weatherTags: [
      'cold',
      'cool',
      'dry'
    ],
    priority: 11
  },

  {
    id: 'classic-shuangjiang',
    category: 'solar-term',
    content:
      '霜降接近冬季，可适当增加温润熟食，但仍应控制总量，避免因为进补而吃得过油、过咸、过饱。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·五味偏走》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、五味偏走',
    basis:
      '依据秋季养收及五味食饮不可过量的原则。',
    seasons: ['autumn'],
    solarTerms: ['霜降'],
    weatherTags: [
      'cold',
      'dry',
      'windy'
    ],
    priority: 10
  },

  /*
   * =========================
   * 五、冬季六节气
   * =========================
   */

  {
    id: 'classic-lidong',
    category: 'solar-term',
    content:
      '立冬宜早睡、适当晚起，注意避寒保暖。饮食可逐渐转为温熟，但不必立即大量滋补。',
    source:
      '《黄帝内经·素问·四气调神大论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter: '四气调神大论',
    basis:
      '依据冬季闭藏、早卧晚起、避寒就温的原则。',
    seasons: ['winter'],
    solarTerms: ['立冬'],
    weatherTags: [
      'cold',
      'windy'
    ],
    priority: 10
  },

  {
    id: 'classic-xiaoxue',
    category: 'solar-term',
    content:
      '小雪气温转寒，可适量选择小米、杂粮粥和温热熟食，减少冰冷饮品及大量生食。',
    source:
      '《饮膳正要·四时所宜》',
    sourceBook: '饮膳正要',
    sourceChapter: '四时所宜',
    basis:
      '依据冬气寒，宜选择温和谷物帮助御寒的原则。',
    seasons: ['winter'],
    solarTerms: ['小雪'],
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 11
  },

  {
    id: 'classic-daxue',
    category: 'solar-term',
    content:
      '大雪宜温养藏护，饭菜以热食、熟食为主。即使天气寒冷，也不宜一次摄入过多肉食和油脂。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·五味偏走》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、五味偏走',
    basis:
      '依据冬季避寒就温及食饮不可过量的原则。',
    seasons: ['winter'],
    solarTerms: ['大雪'],
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 11
  },

  {
    id: 'classic-dongzhi',
    category: 'solar-term',
    content:
      '冬至宜重视休息和保暖，饮食可温和增加能量，但应荤素搭配，避免饮酒过多和过度进补。',
    source:
      '《黄帝内经·上古天真论》《黄帝内经·四气调神大论》',
    sourceBook: '黄帝内经·素问',
    sourceChapter:
      '上古天真论、四气调神大论',
    basis:
      '依据冬季闭藏、饮食有节以及避免以酒为常的原则。',
    seasons: ['winter'],
    solarTerms: ['冬至'],
    weatherTags: [
      'cold',
      'snow'
    ],
    priority: 11
  },

  {
    id: 'classic-xiaohan',
    category: 'solar-term',
    content:
      '小寒宜选择温粥、熟蔬和热汤等温和饮食，避免空腹大量食用生冷食物，进食后注意腹部保暖。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·四时所宜》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、四时所宜',
    basis:
      '依据冬季去寒就温，并以温性谷物调和寒气的原则。',
    seasons: ['winter'],
    solarTerms: ['小寒'],
    weatherTags: [
      'cold',
      'snow',
      'windy'
    ],
    priority: 11
  },

  {
    id: 'classic-dahan',
    category: 'solar-term',
    content:
      '大寒仍宜保暖藏养，饮食温熟而不过厚。补养食物也应控制数量，避免连续多日大鱼大肉。',
    source:
      '《黄帝内经·四气调神大论》《饮膳正要·五味偏走》',
    sourceBook:
      '黄帝内经、饮膳正要',
    sourceChapter:
      '四气调神大论、五味偏走',
    basis:
      '依据冬季养藏和多食容易生疾、少量较为有益的原则。',
    seasons: ['winter'],
    solarTerms: ['大寒'],
    weatherTags: [
      'cold',
      'snow',
      'windy'
    ],
    priority: 11
  }
]

module.exports = CLASSIC_DAILY_TIPS