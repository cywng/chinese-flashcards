/**
 * Curated Starter Decks for a Heritage Learner Reading Menus in China
 * Focuses on cooking methods, sauces/spices, meat cuts, noodle & rice dishes,
 * bubble tea customization, and signature Chinese restaurant dishes.
 */

export const STARTER_DECKS = [
  {
    id: 'deck-curated-phrases',
    name: '💬 Curated Phrases',
    category: 'lesson',
    enabled: true,
    description: 'Hand-picked idioms and multi-word expressions.',
    icon: '💬',
    cards: [
      {
        id: 'cp-1',
        hanzi: '词不达意',
        pinyin: 'cí bù dá yì',
        meaning: 'Words fail to express the intended meaning',
        notes: '词 (words) + 不 (not) + 达 (reach/convey) + 意 (meaning).',
        status: 'new'
      },
      {
        id: 'cp-2',
        hanzi: '泾渭分明',
        pinyin: 'jīng wèi fēn míng',
        meaning: 'Clear-cut / sharply distinct (no gray area)',
        notes: 'From the Jing (泾) and Wei (渭) rivers whose clear and muddy waters meet without mixing.',
        status: 'new'
      },
      {
        id: 'cp-3',
        hanzi: '马马虎虎',
        pinyin: 'mǎ ma hū hū',
        meaning: 'So-so / careless / passable',
        notes: 'Literally "horse-horse tiger-tiger". Used for "just okay" or doing something carelessly.',
        status: 'new'
      },
      {
        id: 'cp-4',
        hanzi: '模模糊糊',
        pinyin: 'mó mo hū hū',
        meaning: 'Vague / blurry / indistinct',
        notes: 'AABB reduplication of 模糊 (mó hu, blurry/vague) for emphasis.',
        status: 'new'
      },
      {
        id: 'cp-5',
        hanzi: '热火朝天',
        pinyin: 'rè huǒ cháo tiān',
        meaning: 'Bustling with activity / in full swing',
        notes: 'Literally "blazing fire reaching the sky" — lively, energetic, and enthusiastic atmosphere.',
        status: 'new'
      },
      {
        id: 'cp-6',
        hanzi: '不冷不热',
        pinyin: 'bù lěng bù rè',
        meaning: 'Neither cold nor hot / lukewarm',
        notes: 'Describes comfortable mild weather or a lukewarm/indifferent attitude.',
        status: 'new'
      },
      {
        id: 'cp-7',
        hanzi: '双十一购物节',
        pinyin: 'shuāng shí yī gòu wù jié',
        meaning: 'Singles\' Day Shopping Festival (Nov 11)',
        notes: '双十一 (Double 11) + 购物 (shopping) + 节 (festival). China\'s biggest online sales event.',
        status: 'new'
      },
      {
        id: 'cp-8',
        hanzi: '古老的历史',
        pinyin: 'gǔ lǎo de lì shǐ',
        meaning: 'Ancient history',
        notes: '古老 (ancient/age-old) + 的 + 历史 (history).',
        status: 'new'
      },
      {
        id: 'cp-9',
        hanzi: '一知半解',
        pinyin: 'yī zhī bàn jiě',
        meaning: 'Half-baked knowledge / scant understanding',
        notes: '一知 (know a little) + 半解 (half understand). Knowing something only superficially.',
        status: 'new'
      },
      {
        id: 'cp-10',
        hanzi: '老少皆宜',
        pinyin: 'lǎo shào jiē yí',
        meaning: 'Suitable for all ages (young and old alike)',
        notes: '老 (old) + 少 (shào, young) + 皆 (all) + 宜 (suitable).',
        status: 'new'
      },
      {
        id: 'cp-11',
        hanzi: '气宇轩昂',
        pinyin: 'qì yǔ xuān áng',
        meaning: 'Dignified, commanding, and impressive in bearing',
        notes: '气宇 (bearing/aura) + 轩昂 (lofty/spirited). High praise for someone\'s presence.',
        status: 'new'
      },
      {
        id: 'cp-12',
        hanzi: '无印良品',
        pinyin: 'wú yìn liáng pǐn',
        meaning: 'MUJI (lit. "no-brand quality goods")',
        notes: '无印 (no brand/stamp) + 良品 (quality goods). Japanese minimalist retail brand.',
        status: 'new'
      },
      {
        id: 'cp-13',
        hanzi: '晚婚晚育',
        pinyin: 'wǎn hūn wǎn yù',
        meaning: 'Late marriage and late childbearing',
        notes: '晚 (late) + 婚 (marriage) + 晚 (late) + 育 (childbearing).',
        status: 'new'
      },
      {
        id: 'cp-14',
        hanzi: '自由恋爱',
        pinyin: 'zì yóu liàn ài',
        meaning: 'Free-choice romance / marrying for love',
        notes: '自由 (free/autonomous) + 恋爱 (romantic relationship). Contrast with arranged marriage (包办婚姻) or 相亲.',
        status: 'new'
      },
      {
        id: 'cp-15',
        hanzi: '半斤八两',
        pinyin: 'bàn jīn bā liǎng',
        meaning: 'Six of one, half a dozen of the other / equally matched',
        notes: 'Historically 1 斤 = 16 两, so 半斤 (half a jin) = 八两 (8 liang) — practically the same (often slightly ironic).',
        status: 'new'
      },
      {
        id: 'cp-16',
        hanzi: '把酒言欢',
        pinyin: 'bǎ jiǔ yán huān',
        meaning: 'Drink and chat merrily together',
        notes: '把酒 (hold up a glass of wine) + 言欢 (talk happily). Enjoying drinks and lively conversation with friends.',
        status: 'new'
      },
      {
        id: 'cp-17',
        hanzi: '生意兴隆',
        pinyin: 'shēng yì xīng lóng',
        meaning: 'Wishing a prosperous / booming business',
        notes: '生意 (business) + 兴隆 (thriving/prosperous). Classic blessing for shop openings and Lunar New Year.',
        status: 'new'
      },
      {
        id: 'cp-18',
        hanzi: '日出而作，日落而息',
        pinyin: 'rì chū ér zuò, rì luò ér xī',
        meaning: 'Work at sunrise, rest at sunset',
        notes: '日出 (sunrise) + 而作 (and work) + 日落 (sunset) + 而息 (and rest). Describes a simple, regular rhythm of life.',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-curated-vocab',
    name: '📝 Curated Vocab',
    category: 'lesson',
    enabled: true,
    description: 'Hand-picked everyday vocabulary for active review.',
    icon: '📝',
    cards: [
      {
        id: 'cv-1',
        hanzi: '节日',
        pinyin: 'jié rì',
        meaning: 'Festival / holiday',
        notes: '节 (festival/node) + 日 (day). E.g. 传统节日 (traditional festival).',
        status: 'new'
      },
      {
        id: 'cv-2',
        hanzi: '古建筑',
        pinyin: 'gǔ jiàn zhù',
        meaning: 'Ancient architecture / historic buildings',
        notes: '古 (ancient) + 建筑 (building/architecture).',
        status: 'new'
      },
      {
        id: 'cv-3',
        hanzi: '利用',
        pinyin: 'lì yòng',
        meaning: 'Make use of / utilize / take advantage of',
        notes: 'Can be neutral ("utilize resources") or negative ("take advantage of someone"). Compare 使用 & 实用.',
        status: 'new'
      },
      {
        id: 'cv-4',
        hanzi: '实用',
        pinyin: 'shí yòng',
        meaning: 'Practical / useful',
        notes: '实 (real/solid) + 用 (use). Adjective for something genuinely handy in daily life.',
        status: 'new'
      },
      {
        id: 'cv-5',
        hanzi: '使用',
        pinyin: 'shǐ yòng',
        meaning: 'Use / employ / operate',
        notes: 'Standard neutral verb for using tools, apps, languages, or objects.',
        status: 'new'
      },
      {
        id: 'cv-6',
        hanzi: '方言',
        pinyin: 'fāng yán',
        meaning: 'Regional dialect',
        notes: '方 (region/place) + 言 (speech). E.g. 广东方言, 四川方言.',
        status: 'new'
      },
      {
        id: 'cv-7',
        hanzi: '计划',
        pinyin: 'jì huà',
        meaning: 'Plan / project / to plan',
        notes: 'Both noun and verb. E.g. 旅行计划 (travel plan).',
        status: 'new'
      },
      {
        id: 'cv-8',
        hanzi: '影响',
        pinyin: 'yǐng xiǎng',
        meaning: 'Influence / impact / to affect',
        notes: '影 (shadow) + 响 (echo). Used as both noun and verb.',
        status: 'new'
      },
      {
        id: 'cv-9',
        hanzi: '流行',
        pinyin: 'liú xíng',
        meaning: 'Popular / trendy / fashionable',
        notes: '流 (flow/spread) + 行 (travel/circulate). E.g. 流行音乐 (pop music).',
        status: 'new'
      },
      {
        id: 'cv-10',
        hanzi: '词汇',
        pinyin: 'cí huì',
        meaning: 'Vocabulary / lexicon',
        notes: '词 (word) + 汇 (collection). E.g. 词汇量 (vocabulary size).',
        status: 'new'
      },
      {
        id: 'cv-11',
        hanzi: '通知',
        pinyin: 'tōng zhī',
        meaning: 'Notify / inform / notice',
        notes: '通 (pass through/communicate) + 知 (know). Both verb and noun.',
        status: 'new'
      },
      {
        id: 'cv-12',
        hanzi: '有趣',
        pinyin: 'yǒu qù',
        meaning: 'Interesting / fun / engaging',
        notes: '有 (have) + 趣 (interest/charm). More concise/written than 有意思.',
        status: 'new'
      },
      {
        id: 'cv-13',
        hanzi: '精确',
        pinyin: 'jīng què',
        meaning: 'Precise / exact (down to fine detail)',
        notes: '精 (fine/refined) + 确 (certain). Stronger emphasis on fine precision than 准确.',
        status: 'new'
      },
      {
        id: 'cv-14',
        hanzi: '准确',
        pinyin: 'zhǔn què',
        meaning: 'Accurate / correct / spot-on',
        notes: '准 (accurate/standard) + 确 (certain). E.g. 发音很准确 (very accurate pronunciation).',
        status: 'new'
      },
      {
        id: 'cv-15',
        hanzi: '闲聊 / 寒暄',
        speak: '闲聊，寒暄',
        pinyin: 'xián liáo / hán xuān',
        meaning: 'Chat casually / exchange pleasantries (small talk)',
        notes: '闲聊 (relaxed casual chat) vs. 寒暄 (polite greeting/small talk, lit. asking about cold & warmth).',
        status: 'new'
      },
      {
        id: 'cv-16',
        hanzi: '推断',
        pinyin: 'tuī duàn',
        meaning: 'Infer / deduce / conclude',
        notes: '推 (push/reason forward) + 断 (judge/decide).',
        status: 'new'
      },
      {
        id: 'cv-17',
        hanzi: '分享',
        pinyin: 'fēn xiǎng',
        meaning: 'Share (experiences, food, ideas, posts)',
        notes: '分 (divide/share) + 享 (enjoy).',
        status: 'new'
      },
      {
        id: 'cv-18',
        hanzi: '大纲',
        pinyin: 'dà gāng',
        meaning: 'Outline / syllabus / framework',
        notes: '大 (main/big) + 纲 (guiding rope of a net).',
        status: 'new'
      },
      {
        id: 'cv-19',
        hanzi: '目的地',
        pinyin: 'mù dì dì',
        meaning: 'Destination',
        notes: '目的 (goal/purpose) + 地 (place).',
        status: 'new'
      },
      {
        id: 'cv-20',
        hanzi: '唯一',
        pinyin: 'wéi yī',
        meaning: 'Only / sole / unique',
        notes: '唯 (only) + 一 (one). E.g. 唯一的选择 (the only choice).',
        status: 'new'
      },
      {
        id: 'cv-21',
        hanzi: '潮湿',
        pinyin: 'cháo shī',
        meaning: 'Humid / damp / moist',
        notes: 'Both characters have the 氵 (water) radical.',
        status: 'new'
      },
      {
        id: 'cv-22',
        hanzi: '淡季',
        pinyin: 'dàn jì',
        meaning: 'Off-season / low season',
        notes: '淡 (light/slow) + 季 (season). Opposite of 旺季.',
        status: 'new'
      },
      {
        id: 'cv-23',
        hanzi: '旺季',
        pinyin: 'wàng jì',
        meaning: 'Peak season / busy season',
        notes: '旺 (prosperous/booming) + 季 (season). Opposite of 淡季.',
        status: 'new'
      },
      {
        id: 'cv-24',
        hanzi: '春季',
        pinyin: 'chūn jì',
        meaning: 'Spring (season)',
        notes: '春 (spring) + 季 (season). More formal than 春天.',
        status: 'new'
      },
      {
        id: 'cv-25',
        hanzi: '夏季',
        pinyin: 'xià jì',
        meaning: 'Summer (season)',
        notes: '夏 (summer) + 季 (season). More formal than 夏天.',
        status: 'new'
      },
      {
        id: 'cv-26',
        hanzi: '秋季',
        pinyin: 'qiū jì',
        meaning: 'Autumn / fall (season)',
        notes: '秋 (autumn) + 季 (season). More formal than 秋天.',
        status: 'new'
      },
      {
        id: 'cv-27',
        hanzi: '冬季',
        pinyin: 'dōng jì',
        meaning: 'Winter (season)',
        notes: '冬 (winter) + 季 (season). More formal than 冬天.',
        status: 'new'
      },
      {
        id: 'cv-28',
        hanzi: '春节',
        pinyin: 'chūn jié',
        meaning: 'Spring Festival / Lunar New Year',
        notes: '春 (spring) + 节 (festival).',
        status: 'new'
      },
      {
        id: 'cv-29',
        hanzi: '中秋节',
        pinyin: 'zhōng qiū jié',
        meaning: 'Mid-Autumn Festival',
        notes: '中 (mid) + 秋 (autumn) + 节 (festival).',
        status: 'new'
      },
      {
        id: 'cv-30',
        hanzi: '雪季',
        pinyin: 'xuě jì',
        meaning: 'Snow season / ski season',
        notes: '雪 (snow) + 季 (season).',
        status: 'new'
      },
      {
        id: 'cv-31',
        hanzi: '假日',
        pinyin: 'jià rì',
        meaning: 'Holiday / day off',
        notes: '假 (jià, leave/holiday) + 日 (day). Often refers to a public holiday or weekend day.',
        status: 'new'
      },
      {
        id: 'cv-32',
        hanzi: '假期',
        pinyin: 'jià qī',
        meaning: 'Vacation / holiday period',
        notes: '假 (jià, holiday) + 期 (period). Refers to a multi-day break or vacation span.',
        status: 'new'
      },
      {
        id: 'cv-33',
        hanzi: '攀岩季',
        pinyin: 'pān yán jì',
        meaning: 'Rock climbing season',
        notes: '攀岩 (rock climbing) + 季 (season).',
        status: 'new'
      },
      {
        id: 'cv-34',
        hanzi: '融入了',
        pinyin: 'róng rù le',
        meaning: 'Blended into / integrated into',
        notes: '融 (melt/blend) + 入 (enter) + 了. E.g. 融入了当地生活 (integrated into local life).',
        status: 'new'
      },
      {
        id: 'cv-35',
        hanzi: '主动',
        pinyin: 'zhǔ dòng',
        meaning: 'Proactive / take the initiative',
        notes: 'Opposite of 被动 (bèi dòng, passive).',
        status: 'new'
      },
      {
        id: 'cv-36',
        hanzi: '改进',
        pinyin: 'gǎi jìn',
        meaning: 'Improve / refine / make better',
        notes: '改 (change) + 进 (advance). Used for processes, methods, or products.',
        status: 'new'
      },
      {
        id: 'cv-37',
        hanzi: '社交 / 社会交往',
        speak: '社交，社会交往',
        pinyin: 'shè jiāo / shè huì jiāo wǎng',
        meaning: 'Socializing / social interaction',
        notes: '社交 is the common short form of 社会交往 (social intercourse/interaction).',
        status: 'new'
      },
      {
        id: 'cv-38',
        hanzi: '线上办公',
        pinyin: 'xiàn shàng bàn gōng',
        meaning: 'Online / remote work (WFH)',
        notes: '线上 (online) + 办公 (do office work).',
        status: 'new'
      },
      {
        id: 'cv-39',
        hanzi: '社媒',
        pinyin: 'shè méi',
        meaning: 'Social media',
        notes: 'Short for 社交媒体 (shè jiāo méi tǐ).',
        status: 'new'
      },
      {
        id: 'cv-40',
        hanzi: '意外',
        pinyin: 'yì wài',
        meaning: 'Unexpected / accident / surprise',
        notes: '意 (expectation) + 外 (outside). Can be adj ("unexpected") or noun ("accident").',
        status: 'new'
      },
      {
        id: 'cv-41',
        hanzi: '参与感',
        pinyin: 'cān yù gǎn',
        meaning: 'Sense of participation / feeling involved',
        notes: '参与 (participate) + 感 (feeling/sense).',
        status: 'new'
      },
      {
        id: 'cv-42',
        hanzi: '在生活中',
        pinyin: 'zài shēng huó zhōng',
        meaning: 'In daily life / in real life',
        notes: '在 (in) + 生活 (life) + 中 (middle/within).',
        status: 'new'
      },
      {
        id: 'cv-43',
        hanzi: '社群',
        pinyin: 'shè qún',
        meaning: 'Community / interest group',
        notes: '社 (society/club) + 群 (group). Common for hobby or online communities.',
        status: 'new'
      },
      {
        id: 'cv-44',
        hanzi: '新一代',
        pinyin: 'xīn yī dài',
        meaning: 'New generation / next generation',
        notes: '新 (new) + 一代 (one generation).',
        status: 'new'
      },
      {
        id: 'cv-45',
        hanzi: '人群',
        pinyin: 'rén qún',
        meaning: 'Crowd / group of people / demographic',
        notes: '人 (people) + 群 (group/crowd).',
        status: 'new'
      },
      {
        id: 'cv-46',
        hanzi: '手感',
        pinyin: 'shǒu gǎn',
        meaning: 'Tactile feel / hand-feel / touch (in sports or games)',
        notes: '手 (hand) + 感 (feel). Describes texture to the touch or being "in the zone" (手感很好).',
        status: 'new'
      },
      {
        id: 'cv-47',
        hanzi: '印象深刻',
        pinyin: 'yìn xiàng shēn kè',
        meaning: 'Leave a deep impression / memorable',
        notes: '印象 (impression) + 深刻 (deep/profound).',
        status: 'new'
      },
      {
        id: 'cv-48',
        hanzi: '计算 / 算计',
        speak: '计算，算计',
        pinyin: 'jì suàn / suàn ji',
        meaning: 'Calculate (neutral) vs. scheme / plot against (negative)',
        notes: 'Same two characters flipped! 计算 = math/compute; 算计 = calculate selfishly or plot against someone.',
        status: 'new'
      },
      {
        id: 'cv-49',
        hanzi: '茉莉',
        pinyin: 'mò lì',
        meaning: 'Jasmine',
        notes: 'Both characters have the 艹 (grass/plant) radical. E.g. 茉莉花茶 (jasmine tea).',
        status: 'new'
      },
      {
        id: 'cv-50',
        hanzi: '蔬菜',
        pinyin: 'shū cài',
        meaning: 'Vegetables',
        notes: 'Both characters carry the 艹 (plant) radical.',
        status: 'new'
      },
      {
        id: 'cv-51',
        hanzi: '菠菜',
        pinyin: 'bō cài',
        meaning: 'Spinach',
        notes: '艹 (plant) radical. Compare 菠萝 (bō luó, pineapple).',
        status: 'new'
      },
      {
        id: 'cv-52',
        hanzi: '卷心菜 / 包菜',
        speak: '卷心菜，包菜',
        pinyin: 'juǎn xīn cài / bāo cài',
        meaning: 'Cabbage',
        notes: '卷心菜 (rolled-heart veggie) and 包菜 (wrapped veggie) are common everyday names for cabbage.',
        status: 'new'
      },
      {
        id: 'cv-53',
        hanzi: '葱',
        pinyin: 'cōng',
        meaning: 'Scallion / green onion',
        notes: 'One of the 3 essential Chinese aromatics: 葱姜蒜 (scallion, ginger, garlic).',
        status: 'new'
      },
      {
        id: 'cv-54',
        hanzi: '蒜',
        pinyin: 'suàn',
        meaning: 'Garlic',
        notes: 'E.g. 蒜蓉 (minced garlic), 大蒜 (garlic bulb).',
        status: 'new'
      },
      {
        id: 'cv-55',
        hanzi: '姜',
        pinyin: 'jiāng',
        meaning: 'Ginger',
        notes: 'E.g. 生姜 (fresh ginger), 姜丝 (shredded ginger).',
        status: 'new'
      },
      {
        id: 'cv-56',
        hanzi: '接受',
        pinyin: 'jiē shòu',
        meaning: 'Accept / receive / come to terms with',
        notes: '接 (receive/catch) + 受 (accept/endure).',
        status: 'new'
      },
      {
        id: 'cv-57',
        hanzi: '允许',
        pinyin: 'yǔn xǔ',
        meaning: 'Allow / permit',
        notes: 'Example: 你得到 council 的允许了吗？(Did you get permission from the council?)',
        status: 'new'
      },
      {
        id: 'cv-58',
        hanzi: '类似',
        pinyin: 'lèi sì',
        meaning: 'Similar / analogous',
        notes: '类 (category/kind) + 似 (resemble).',
        status: 'new'
      },
      {
        id: 'cv-59',
        hanzi: '忌口',
        pinyin: 'jì kǒu',
        meaning: 'Dietary restrictions / avoid certain foods',
        notes: 'Example: 我没什么忌口。(I don\'t have any dietary restrictions / I eat anything.)',
        status: 'new'
      },
      {
        id: 'cv-60',
        hanzi: '遇见',
        pinyin: 'yù jiàn',
        meaning: 'Meet / come across / encounter',
        notes: 'Example: 我没遇见过。(I\'ve never come across / encountered that.)',
        status: 'new'
      },
      {
        id: 'cv-61',
        hanzi: '禁忌',
        pinyin: 'jìn jì',
        meaning: 'Taboo / forbidden practice',
        notes: '禁 (forbid) + 忌 (avoid/taboo). E.g. 文化禁忌 (cultural taboo).',
        status: 'new'
      },
      {
        id: 'cv-62',
        hanzi: '规律',
        pinyin: 'guī lǜ',
        meaning: 'Regular / pattern / routine',
        notes: 'E.g. 生活很规律 (live a regular routine), 找规律 (find the pattern).',
        status: 'new'
      },
      {
        id: 'cv-63',
        hanzi: '流浪猫 / 狗',
        speak: '流浪猫，流浪狗',
        pinyin: 'liú làng māo / gǒu',
        meaning: 'Stray cat / stray dog',
        notes: '流浪 (wander/roam homelessly) + 猫 (cat) / 狗 (dog).',
        status: 'new'
      },
      {
        id: 'cv-64',
        hanzi: '单身汉',
        pinyin: 'dān shēn hàn',
        meaning: 'Bachelor / single man',
        notes: '单身 (single) + 汉 (man/fellow).',
        status: 'new'
      },
      {
        id: 'cv-65',
        hanzi: '收养 / 领养',
        speak: '收养，领养',
        pinyin: 'shōu yǎng / lǐng yǎng',
        meaning: 'Adopt (a pet or child)',
        notes: '收养 (take in and raise) and 领养 (formally adopt, e.g. 领养代替购买 — adopt, don\'t shop).',
        status: 'new'
      },
      {
        id: 'cv-66',
        hanzi: '幸运',
        pinyin: 'xìng yùn',
        meaning: 'Lucky / fortunate',
        notes: '幸 (fortunate) + 运 (luck/fortune).',
        status: 'new'
      },
      {
        id: 'cv-67',
        hanzi: '家乡',
        pinyin: 'jiā xiāng',
        meaning: 'Hometown / native place',
        notes: '家 (home/family) + 乡 (countryside/native village). Warm, nostalgic tone.',
        status: 'new'
      },
      {
        id: 'cv-68',
        hanzi: '安全感',
        pinyin: 'ān quán gǎn',
        meaning: 'Sense of security / feeling safe',
        notes: '安全 (safe/secure) + 感 (feeling/sense).',
        status: 'new'
      },
      {
        id: 'cv-69',
        hanzi: '沐浴',
        pinyin: 'mù yù',
        meaning: 'Bathe / shower / be bathed in',
        notes: 'Literary/formal for bathing (沐浴露 = body wash) or figuratively 沐浴在阳光下 (bathed in sunlight).',
        status: 'new'
      },
      {
        id: 'cv-70',
        hanzi: '字辈',
        pinyin: 'zì bèi',
        meaning: 'Generation character (in traditional Chinese names)',
        notes: '字 (character) + 辈 (generation). A shared character in given names marking one\'s generation in a clan.',
        status: 'new'
      },
      {
        id: 'cv-71',
        hanzi: '婚礼',
        pinyin: 'hūn lǐ',
        meaning: 'Wedding / wedding ceremony',
        notes: '婚 (marriage) + 礼 (ceremony/ritual).',
        status: 'new'
      },
      {
        id: 'cv-72',
        hanzi: '姑娘 / 靓女 / 美女',
        speak: '姑娘，靓女，美女',
        pinyin: 'gū niang / liàng nǚ / měi nǚ',
        meaning: 'Young woman / pretty lady (casual forms of address)',
        notes: '姑娘 (northern/gentle), 靓女 (Cantonese/southern "pretty girl"), 美女 (ubiquitous casual address in China).',
        status: 'new'
      },
      {
        id: 'cv-73',
        hanzi: '打卡',
        pinyin: 'dǎ kǎ',
        meaning: 'Clock in/out; check in at a trendy spot / log a daily habit',
        notes: 'Originally punching a time card at work; now widely used for visiting viral cafes/landmarks or tracking daily study.',
        status: 'new'
      },
      {
        id: 'cv-74',
        hanzi: '印',
        pinyin: 'yìn',
        meaning: 'Print / stamp / seal / mark',
        notes: 'E.g. 打印 (print), 印象 (impression), 无印良品 (no-stamp quality goods).',
        status: 'new'
      },
      {
        id: 'cv-75',
        hanzi: '良品',
        pinyin: 'liáng pǐn',
        meaning: 'Quality product / fine goods',
        notes: '良 (good/fine) + 品 (product/goods). E.g. 无印良品 (MUJI).',
        status: 'new'
      },
      {
        id: 'cv-76',
        hanzi: '食品',
        pinyin: 'shí pǐn',
        meaning: 'Food / food products (commercial/packaged)',
        notes: '食 (food/eat) + 品 (product). E.g. 食品安全 (food safety).',
        status: 'new'
      },
      {
        id: 'cv-77',
        hanzi: '药品',
        pinyin: 'yào pǐn',
        meaning: 'Medicine / pharmaceuticals',
        notes: '药 (medicine) + 品 (product).',
        status: 'new'
      },
      {
        id: 'cv-78',
        hanzi: '字句',
        pinyin: 'zì jù',
        meaning: 'Words and sentences / phrasing',
        notes: '字 (character/word) + 句 (sentence).',
        status: 'new'
      },
      {
        id: 'cv-79',
        hanzi: '“把”字句',
        speak: '把字句',
        pinyin: '"bǎ" zì jù',
        meaning: 'The "bǎ" sentence structure (grammar)',
        notes: 'Pattern: Subject + 把 + Object + Verb + Result/Complement (emphasizes what happens to the object).',
        status: 'new'
      },
      {
        id: 'cv-80',
        hanzi: '外卖',
        pinyin: 'wài mài',
        meaning: 'Takeaway / food delivery',
        notes: '外 (outside) + 卖 (sell). E.g. 点外卖 (order food delivery). Contrast with 堂食 (dine-in).',
        status: 'new'
      },
      {
        id: 'cv-81',
        hanzi: '快递',
        pinyin: 'kuài dì',
        meaning: 'Express delivery / courier / parcel',
        notes: '快 (fast) + 递 (deliver/hand over). E.g. 取快递 (pick up a parcel).',
        status: 'new'
      },
      {
        id: 'cv-82',
        hanzi: '找',
        pinyin: 'zhǎo',
        meaning: 'Look for / find / give change (money)',
        notes: '提手旁 (扌). E.g. 找工作 (look for a job), 找钱 (give change).',
        status: 'new'
      },
      {
        id: 'cv-83',
        hanzi: '对象',
        pinyin: 'duì xiàng',
        meaning: 'Romantic partner (boyfriend/girlfriend); target / object',
        notes: 'E.g. 找对象 (look for a partner), 谈对象 (be dating).',
        status: 'new'
      },
      {
        id: 'cv-84',
        hanzi: '交换',
        pinyin: 'jiāo huàn',
        meaning: 'Exchange / swap',
        notes: 'E.g. 交换项目 (exchange program), 交换生 (exchange student), 交换联系方式 (exchange contact info).',
        status: 'new'
      },
      {
        id: 'cv-85',
        hanzi: '无限时',
        pinyin: 'wú xiàn shí',
        meaning: 'Unlimited time / no time limit',
        notes: '无 (no) + 限 (limit) + 时 (time). Often seen at buffets, cafes, or karaoke.',
        status: 'new'
      },
      {
        id: 'cv-86',
        hanzi: '爬山',
        pinyin: 'pá shān',
        meaning: 'Hike / climb a mountain',
        notes: '爬 (climb/crawl) + 山 (mountain).',
        status: 'new'
      },
      {
        id: 'cv-87',
        hanzi: '爪',
        speak: '爪，猫爪，鸡爪',
        pinyin: 'zhuǎ / zhǎo',
        meaning: 'Paw / claw (e.g. 猫爪 cat paw, 鸡爪 chicken feet)',
        notes: 'Spoken zhuǎ for animal paws/feet (猫爪, 鸡爪); literary zhǎo in idioms (张牙舞爪).',
        status: 'new'
      },
      {
        id: 'cv-88',
        hanzi: '实际上',
        pinyin: 'shí jì shàng',
        meaning: 'Actually / in fact / in reality',
        notes: '实际 (reality/actual) + 上. More formal than 其实 (qí shí).',
        status: 'new'
      },
      {
        id: 'cv-89',
        hanzi: '市政厅',
        pinyin: 'shì zhèng tīng',
        meaning: 'City hall / town hall / council',
        notes: '市政 (municipal government) + 厅 (hall).',
        status: 'new'
      },
      {
        id: 'cv-90',
        hanzi: '除非',
        pinyin: 'chú fēi',
        meaning: 'Unless / only if',
        notes: 'Often paired with 否则 (otherwise) or 才 (only then).',
        status: 'new'
      },
      {
        id: 'cv-91',
        hanzi: '盲盒',
        pinyin: 'máng hé',
        meaning: 'Blind box (mystery collectible toy box)',
        notes: '盲 (blind) + 盒 (box). Huge trend in China (e.g. Pop Mart / 泡泡玛特).',
        status: 'new'
      },
      {
        id: 'cv-92',
        hanzi: '铁轨',
        pinyin: 'tiě guǐ',
        meaning: 'Railway track / train rails',
        notes: '铁 (iron) + 轨 (track/rail).',
        status: 'new'
      },
      {
        id: 'cv-93',
        hanzi: '放假',
        pinyin: 'fàng jià',
        meaning: 'Have a holiday / go on break / day off',
        notes: 'Leave types: 请事假 (personal leave) / 请病假 (sick leave) / 请年假 (annual leave) / 请婚假 (marriage leave).',
        status: 'new'
      },
      {
        id: 'cv-94',
        hanzi: '结婚率 / 生育率',
        speak: '结婚率，生育率',
        pinyin: 'jié hūn lǜ / shēng yù lǜ',
        meaning: 'Marriage rate / birth rate',
        notes: '率 (lǜ) = rate / ratio. Also 利率 (interest rate), 效率 (efficiency).',
        status: 'new'
      },
      {
        id: 'cv-95',
        hanzi: '相亲',
        pinyin: 'xiāng qīn',
        meaning: 'Blind date / matchmaking meeting',
        notes: 'Often arranged by parents, relatives, or matchmakers with marriage in mind.',
        status: 'new'
      },
      {
        id: 'cv-96',
        hanzi: '生产',
        pinyin: 'shēng chǎn',
        meaning: 'Produce / manufacture; give birth (medical/formal)',
        notes: '生 (generate/birth) + 产 (produce/deliver).',
        status: 'new'
      },
      {
        id: 'cv-97',
        hanzi: '生育',
        pinyin: 'shēng yù',
        meaning: 'Give birth / childbearing / fertility',
        notes: 'Not 生日 (shēng rì, birthday)! 生 (give birth) + 育 (raise/nurture).',
        status: 'new'
      },
      {
        id: 'cv-98',
        hanzi: '派对',
        pinyin: 'pài duì',
        meaning: 'Party',
        notes: 'Transliteration of English "party". E.g. 生日派对 (birthday party).',
        status: 'new'
      },
      {
        id: 'cv-99',
        hanzi: '聚会',
        pinyin: 'jù huì',
        meaning: 'Gathering / get-together / meetup',
        notes: '聚 (gather) + 会 (meet). E.g. 朋友聚会 (friends get-together).',
        status: 'new'
      },
      {
        id: 'cv-100',
        hanzi: '聚餐',
        pinyin: 'jù cān',
        meaning: 'Group meal / dine together',
        notes: '聚 (gather) + 餐 (meal). Common for team dinners (公司聚餐) or family/friend feasts.',
        status: 'new'
      },
      {
        id: 'cv-101',
        hanzi: '聚',
        pinyin: 'jù',
        meaning: 'Gather / get together / assemble',
        notes: 'Example: 我们今天聚在这里，是为了庆祝 xx 生日。(We gathered here today to celebrate xx\'s birthday.)',
        status: 'new'
      },
      {
        id: 'cv-102',
        hanzi: '随意',
        pinyin: 'suí yì',
        meaning: 'Casual / as you please / at will',
        notes: '随 (follow) + 意 (wish/will). E.g. 请随意 (please make yourself at home / feel free).',
        status: 'new'
      },
      {
        id: 'cv-103',
        hanzi: '运气',
        pinyin: 'yùn qi',
        meaning: 'Luck / fortune',
        notes: 'Example: 一半看运气，一半看技巧。(Half depends on luck, half on skill.)',
        status: 'new'
      },
      {
        id: 'cv-104',
        hanzi: '技巧',
        pinyin: 'jì qiǎo',
        meaning: 'Skill / technique / knack',
        notes: 'Example: 一半看运气，一半看技巧。(Half depends on luck, half on skill.)',
        status: 'new'
      },
      {
        id: 'cv-105',
        hanzi: '谦虚',
        pinyin: 'qiān xū',
        meaning: 'Modest / humble',
        notes: 'E.g. 你太谦虚了 (You\'re being too modest).',
        status: 'new'
      },
      {
        id: 'cv-106',
        hanzi: '社区',
        pinyin: 'shè qū',
        meaning: 'Neighborhood / local community',
        notes: '社 (society/community) + 区 (area/district). Compare 社群 (interest-based community).',
        status: 'new'
      },
      {
        id: 'cv-107',
        hanzi: '堂食',
        pinyin: 'táng shí',
        meaning: 'Dine-in (eating at the restaurant)',
        notes: '堂 (dining hall) + 食 (eat). Opposite of 外卖 (delivery) / 打包 (takeaway).',
        status: 'new'
      },
      {
        id: 'cv-108',
        hanzi: '便利店',
        pinyin: 'biàn lì diàn',
        meaning: 'Convenience store',
        notes: '便利 (convenient) + 店 (shop). E.g. 7-Eleven, FamilyMart (全家), Lawson (罗森).',
        status: 'new'
      },
      {
        id: 'cv-109',
        hanzi: '美食广场 / 美食街',
        speak: '美食广场，美食街',
        pinyin: 'měi shí guǎng chǎng / měi shí jiē',
        meaning: 'Food court / food street',
        notes: '美食 (delicious food) + 广场 (plaza/court) / 街 (street).',
        status: 'new'
      },
      {
        id: 'cv-110',
        hanzi: '超高温',
        pinyin: 'chāo gāo wēn',
        meaning: 'Ultra-high temperature (UHT / extreme heat)',
        notes: '超 (ultra/super) + 高温 (high temperature).',
        status: 'new'
      },
      {
        id: 'cv-111',
        hanzi: '钥匙',
        pinyin: 'yào shi',
        meaning: 'Key',
        notes: 'Note pronunciation: 钥 is yào (4th tone) and 匙 is neutral shi here!',
        status: 'new'
      },
      {
        id: 'cv-112',
        hanzi: '签证',
        pinyin: 'qiān zhèng',
        meaning: 'Visa',
        notes: 'Types: 电子签 (e-visa) / 旅游签 (tourist) / 商务签 (business) / 探亲签 (family visit) · 免签 (visa-free).',
        status: 'new'
      },
      {
        id: 'cv-113',
        hanzi: '延长',
        pinyin: 'yán cháng',
        meaning: 'Extend / prolong',
        notes: '延 (postpone/extend) + 长 (long). E.g. 延长签证 (extend a visa), 延长时间 (extend time).',
        status: 'new'
      },
      {
        id: 'cv-114',
        hanzi: '谨慎',
        pinyin: 'jǐn shèn',
        meaning: 'Cautious / prudent / careful',
        notes: 'Emphasizes being careful to avoid mistakes or risk. Compare 仔细 (thorough/attentive to detail).',
        status: 'new'
      },
      {
        id: 'cv-115',
        hanzi: '仔细',
        pinyin: 'zǐ xì',
        meaning: 'Careful / thorough / attentive to detail',
        notes: 'E.g. 仔细看 (look closely), 仔细检查 (check carefully).',
        status: 'new'
      },
      {
        id: 'cv-116',
        hanzi: '包容',
        pinyin: 'bāo róng',
        meaning: 'Tolerant / inclusive / forgiving',
        notes: '包 (embrace/include) + 容 (hold/forgive). E.g. 包容不同的文化 (embrace different cultures).',
        status: 'new'
      },
      {
        id: 'cv-117',
        hanzi: '游水海鲜 vs 冷冻海鲜',
        speak: '游水海鲜，冷冻海鲜',
        pinyin: 'yóu shuǐ hǎi xiān / lěng dòng hǎi xiān',
        meaning: 'Live (swimming) seafood vs. frozen seafood',
        notes: '游水 (live/swimming in tanks, Cantonese-influenced dining term) vs. 冷冻 (frozen).',
        status: 'new'
      },
      {
        id: 'cv-118',
        hanzi: '速冻 / 急冻海鲜',
        speak: '速冻海鲜，急冻海鲜',
        pinyin: 'sù dòng / jí dòng hǎi xiān',
        meaning: 'Quick-frozen / flash-frozen seafood',
        notes: '速冻 (rapid-freeze, mainland common) / 急冻 (flash-freeze, Cantonese/HK common).',
        status: 'new'
      },
      {
        id: 'cv-119',
        hanzi: '品味',
        pinyin: 'pǐn wèi',
        meaning: 'Savor / appreciate (verb); taste / refinement (noun)',
        notes: '品 (sample/taste) + 味 (flavor). E.g. 品味美食 (savor food), 很有品味 (have great taste).',
        status: 'new'
      },
      {
        id: 'cv-120',
        hanzi: '吹牛',
        pinyin: 'chuī niú',
        meaning: 'Brag / boast / talk big',
        notes: 'Literally "blow up a cow" (short for 吹牛皮). Colloquial and playful.',
        status: 'new'
      },
      {
        id: 'cv-121',
        hanzi: '器 (vs 机)',
        speak: '器，机',
        pinyin: 'qì (vs jī)',
        meaning: 'Device / vessel / utensil / instrument (vs. 机 = machine)',
        notes: '器 = tool, container, or device (电器, 路由器, 乐器); 机 = powered machine or engine (手机, 洗衣机, 飞机).',
        status: 'new'
      },
      {
        id: 'cv-122',
        hanzi: '现代',
        pinyin: 'xiàn dài',
        meaning: 'Modern / contemporary',
        notes: 'E.g. 现代汉语 (Modern Chinese) vs. 古代汉语 (Classical/Ancient Chinese).',
        status: 'new'
      },
      {
        id: 'cv-123',
        hanzi: '演讲',
        pinyin: 'yǎn jiǎng',
        meaning: 'Speech / lecture / give a talk',
        notes: '演 (perform/present) + 讲 (speak). Both noun and verb.',
        status: 'new'
      },
      {
        id: 'cv-124',
        hanzi: '了解',
        pinyin: 'liǎo jiě',
        meaning: 'Understand / know well / find out about',
        notes: 'Note pronunciation: 了 is liǎo (3rd tone) here!',
        status: 'new'
      },
      {
        id: 'cv-125',
        hanzi: '偏向(于)',
        speak: '偏向于',
        pinyin: 'piān xiàng (yú)',
        meaning: 'Lean toward / be inclined to / favor',
        notes: '偏 (lean/tilt) + 向 (direction) + 于 (toward). E.g. 我更偏向于… (I lean more toward...).',
        status: 'new'
      },
      {
        id: 'cv-126',
        hanzi: '买卖 / 生意 / 贸易',
        speak: '买卖，生意，贸易',
        pinyin: 'mǎi mài / shēng yì / mào yì',
        meaning: 'Buying & selling / business / trade',
        notes: 'Register ladder: 买卖 (colloquial buying & selling) → 生意 (everyday business) → 贸易 (formal/international trade).',
        status: 'new'
      },
      {
        id: 'cv-127',
        hanzi: '风格',
        pinyin: 'fēng gé',
        meaning: 'Style / aesthetic / manner',
        notes: 'E.g. 装修风格 (interior design style), 个人风格 (personal style).',
        status: 'new'
      },
      {
        id: 'cv-128',
        hanzi: 'AA',
        speak: '我们分开买单，我们AA，我们A一下',
        pinyin: 'AA (zhì)',
        meaning: 'Split the bill / go Dutch',
        notes: 'Examples: 我们分开买单 / 我们 AA / 我们 A 一下。(Let\'s split the bill.)',
        status: 'new'
      },
      {
        id: 'cv-129',
        hanzi: '刮大风',
        pinyin: 'guā dà fēng',
        meaning: 'Blow a strong wind / very windy',
        notes: '刮 (blow, for wind) + 大风 (strong wind). Note: wind uses 刮, rain/snow uses 下.',
        status: 'new'
      },
      {
        id: 'cv-130',
        hanzi: '形容',
        pinyin: 'xíng róng',
        meaning: 'Describe / depict',
        notes: 'E.g. 很难形容 (hard to describe), 形容词 (adjective).',
        status: 'new'
      },
      {
        id: 'cv-131',
        hanzi: '正式',
        pinyin: 'zhèng shì',
        meaning: 'Formal / official',
        notes: 'Example: 正式放假 (officially on holiday).',
        status: 'new'
      },
      {
        id: 'cv-132',
        hanzi: '坚持',
        pinyin: 'jiān chí',
        meaning: 'Persist / persevere / stick with it',
        notes: 'Example: 坚持到最后一刻 (hold on / stick with it until the very last moment).',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-cooking-flavors',
    name: '🔥 烹饪与口味 (Cooking & Flavors)',
    category: 'menu',
    description: 'Essential cooking methods (roast, braise, steam, fry) and flavor profiles (soy, pepper, garlic, spicy) found on every Chinese menu.',
    icon: '🔥',
    cards: [
      {
        id: 'cf-1',
        hanzi: '红烧',
        pinyin: 'hóng shāo',
        meaning: 'Braised in soy sauce & sugar ("red-cooked")',
        notes: '红 (red) + 烧 (braise/roast). Rich, savory-sweet dark soy glaze (e.g. 红烧肉, 红烧牛肉面).',
        status: 'new'
      },
      {
        id: 'cf-2',
        hanzi: '清蒸',
        pinyin: 'qīng zhēng',
        meaning: 'Steamed in light broth/ginger-scallion',
        notes: '清 (clear/light) + 蒸 (steam). Classic method for fresh fish (清蒸鲈鱼) to highlight natural sweetness.',
        status: 'new'
      },
      {
        id: 'cf-3',
        hanzi: '爆炒',
        pinyin: 'bào chǎo',
        meaning: 'Flash stir-fried over high wok heat',
        notes: '爆 (explode/flash-heat) + 炒 (stir-fry). Quick cooking for tender crunch and "wok hei".',
        status: 'new'
      },
      {
        id: 'cf-4',
        hanzi: '干煸',
        pinyin: 'gān biān',
        meaning: 'Dry-fried until blistered and crispy',
        notes: '干 (dry) + 煸 (stir-fry out moisture). Used for string beans (干煸四季豆) or crispy beef.',
        status: 'new'
      },
      {
        id: 'cf-5',
        hanzi: '凉拌',
        pinyin: 'liáng bàn',
        meaning: 'Cold-tossed in dressing/sauce',
        notes: '凉 (cold) + 拌 (mix/toss). Cold appetizers tossed with garlic, vinegar, chili oil, and sesame.',
        status: 'new'
      },
      {
        id: 'cf-6',
        hanzi: '卤水',
        pinyin: 'lǔ shuǐ',
        meaning: 'Spiced master soy brine (for simmering meats, eggs & tofu)',
        notes: '卤 (spiced brine/stew) + 水 (liquid). Also seen as 卤味 (lǔ wèi) for braised meats, eggs, and tofu.',
        status: 'new'
      },
      {
        id: 'cf-7',
        hanzi: '炭烤',
        pinyin: 'tàn kǎo',
        meaning: 'Charcoal grilled / roasted',
        notes: '炭 (charcoal) + 烤 (roast/grill). Seen on BBQ skewer (烧烤 shāo kǎo) and grilled fish menus.',
        status: 'new'
      },
      {
        id: 'cf-8',
        hanzi: '香煎',
        pinyin: 'xiāng jiān',
        meaning: 'Pan-seared / pan-fried until fragrant',
        notes: '香 (fragrant) + 煎 (shallow pan-fry). Crispy outside, tender inside.',
        status: 'new'
      },
      {
        id: 'cf-9',
        hanzi: '水煮',
        pinyin: 'shuǐ zhǔ',
        meaning: 'Poached in sizzling chili & peppercorn oil',
        notes: 'Literally "water boiled", but on Sichuan menus it means a fiery, numbing chili-oil bath!',
        status: 'new'
      },
      {
        id: 'cf-10',
        hanzi: '白灼',
        pinyin: 'bái zhuó',
        meaning: 'Poached/blanched plain with soy dip',
        notes: '白 (plain/clear) + 灼 (scald). Common on Cantonese menus for shrimp (白灼虾) and greens (白灼菜心).',
        status: 'new'
      },
      {
        id: 'cf-11',
        hanzi: '干锅',
        pinyin: 'gān guō',
        meaning: 'Sizzling dry-pot (mini wok over flame)',
        notes: '干 (dry/no broth) + 锅 (pot). Served in a small metal wok kept sizzling at the table.',
        status: 'new'
      },
      {
        id: 'cf-12',
        hanzi: '砂锅',
        pinyin: 'shā guō',
        meaning: 'Claypot casserole / stew',
        notes: '砂 (sand/earthenware) + 锅 (pot). Retains heat for bubbling soups, tofu, and glass noodles.',
        status: 'new'
      },
      {
        id: 'cf-13',
        hanzi: '铁板',
        pinyin: 'tiě bǎn',
        meaning: 'Sizzling iron plate',
        notes: '铁 (iron) + 板 (plate). Served piping hot on cast iron (e.g. 铁板牛肉, 铁板豆腐).',
        status: 'new'
      },
      {
        id: 'cf-14',
        hanzi: '油焖',
        pinyin: 'yóu mèn',
        meaning: 'Oil-braised in rich savory glaze',
        notes: '油 (oil) + 焖 (simmer tightly covered). Classic for prawns (油焖大虾) and bamboo shoots (油焖春笋).',
        status: 'new'
      },
      {
        id: 'cf-15',
        hanzi: '高汤',
        pinyin: 'gāo tāng',
        meaning: 'Supreme stock / rich slow-simmered broth',
        notes: '高 (high/supreme) + 汤 (soup). Also 浓汤 (nóng tāng = thick creamy bone broth) vs 清汤 (qīng tāng = clear broth).',
        status: 'new'
      },
      {
        id: 'cf-16',
        hanzi: '麻辣',
        pinyin: 'má là',
        meaning: 'Numbing and spicy (Sichuan peppercorn + chili)',
        notes: '麻 (numbing tingle from 花椒) + 辣 (hot chili).',
        status: 'new'
      },
      {
        id: 'cf-17',
        hanzi: '酸辣',
        pinyin: 'suān là',
        meaning: 'Hot and sour (vinegar & chili)',
        notes: '酸 (sour) + 辣 (spicy). E.g. 酸辣汤 (hot & sour soup), 酸辣土豆丝.',
        status: 'new'
      },
      {
        id: 'cf-18',
        hanzi: '蒜蓉',
        pinyin: 'suàn róng',
        meaning: 'Minced garlic sauce/topping',
        notes: '蒜 (garlic) + 蓉 (finely mashed/minced). Essential for veggies and seafood (蒜蓉西兰花, 蒜蓉生蚝).',
        status: 'new'
      },
      {
        id: 'cf-19',
        hanzi: '椒盐',
        pinyin: 'jiāo yán',
        meaning: 'Roasted Sichuan pepper-salt seasoning',
        notes: '椒 (peppercorn) + 盐 (salt). Crispy dry-rubbed fried dishes (椒盐排条, 椒盐皮皮虾).',
        status: 'new'
      },
      {
        id: 'cf-20',
        hanzi: '糖醋',
        pinyin: 'táng cù',
        meaning: 'Sweet and sour (sugar & vinegar glaze)',
        notes: '糖 (sugar) + 醋 (vinegar). E.g. 糖醋排骨 (sweet & sour pork ribs).',
        status: 'new'
      },
      {
        id: 'cf-21',
        hanzi: '葱油',
        pinyin: 'cōng yóu',
        meaning: 'Infused scallion oil',
        notes: '葱 (scallion) + 油 (oil). Fragrant browned green onion oil (葱油拌面, 葱油饼).',
        status: 'new'
      },
      {
        id: 'cf-22',
        hanzi: '酱香',
        pinyin: 'jiàng xiāng',
        meaning: 'Savory fermented soy-paste flavor',
        notes: '酱 (bean paste/soy sauce) + 香 (aroma). Rich, non-spicy umami flavor profile.',
        status: 'new'
      },
      {
        id: 'cf-23',
        hanzi: '鱼香',
        pinyin: 'yú xiāng',
        meaning: '"Fish-fragrant" garlic-ginger-sweet-vinegar chili sauce',
        notes: 'Contains NO fish! Named because it uses traditional Sichuan fish-seasoning aromatics (scallion, ginger, garlic, pickled chili, sugar, vinegar).',
        status: 'new'
      },
      {
        id: 'cf-24',
        hanzi: '黑椒',
        pinyin: 'hēi jiāo',
        meaning: 'Black pepper sauce',
        notes: '黑 (black) + 椒 (pepper). Common with beef (黑椒牛柳 = black pepper beef tenderloin strips).',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-meats-seafood',
    name: '🥩 肉类与海鲜 (Meats, Cuts & Seafood)',
    category: 'menu',
    description: 'Specific cuts of pork, beef, poultry, offal, and seafood so you always know what part of the animal you are ordering.',
    icon: '🥩',
    cards: [
      {
        id: 'ms-1',
        hanzi: '五花肉',
        pinyin: 'wǔ huā ròu',
        meaning: 'Pork belly (layered fat and lean meat)',
        notes: 'Literally "five-flower meat" referring to the marbling layers of skin, fat, and muscle.',
        status: 'new'
      },
      {
        id: 'ms-2',
        hanzi: '里脊肉',
        pinyin: 'lǐ jǐ ròu',
        meaning: 'Tenderloin (extra-lean pork or beef strip)',
        notes: '里脊 = inner spine tenderloin. Super soft, boneless, very lean cut (e.g. 糖醋里脊).',
        status: 'new'
      },
      {
        id: 'ms-3',
        hanzi: '排骨',
        pinyin: 'pái gǔ',
        meaning: 'Pork spare ribs / short ribs',
        notes: '排 (row) + 骨 (bone). Bite-sized rib pieces on Chinese menus.',
        status: 'new'
      },
      {
        id: 'ms-4',
        hanzi: '牛腩',
        pinyin: 'niú nǎn',
        meaning: 'Beef brisket / flank',
        notes: '牛 (beef) + 腩 (belly/brisket). Slow-braised until melt-in-your-mouth tender in soups and curries.',
        status: 'new'
      },
      {
        id: 'ms-5',
        hanzi: '肥牛',
        pinyin: 'féi niú',
        meaning: 'Thinly shaved marbled beef rolls',
        notes: '肥 (fatty/marbled) + 牛 (beef). Standard cut for hotpot, sour soup (金汤肥牛), and rice bowls.',
        status: 'new'
      },
      {
        id: 'ms-6',
        hanzi: '牛腱子',
        pinyin: 'niú jiàn zi',
        meaning: 'Beef shank (lean muscle laced with tendon)',
        notes: '腱 (tendon/shank). Usually spiced, braised in master broth, and sliced cold (卤牛腱).',
        status: 'new'
      },
      {
        id: 'ms-7',
        hanzi: '猪蹄',
        pinyin: 'zhū tí',
        meaning: 'Pork trotters / pig feet (also called 猪手)',
        notes: '猪 (pig) + 蹄 (hoof). Rich in collagen, roasted (烤猪蹄) or soy-braised.',
        status: 'new'
      },
      {
        id: 'ms-8',
        hanzi: '肉末',
        pinyin: 'ròu mò',
        meaning: 'Minced pork / ground meat (also 肉碎)',
        notes: '肉 (pork) + 末 (fine bits/powder). Used to flavor veggies & noodles (肉末茄子, 担担面).',
        status: 'new'
      },
      {
        id: 'ms-9',
        hanzi: '肉丝',
        pinyin: 'ròu sī',
        meaning: 'Julienne shredded pork strips',
        notes: '丝 (silk thread/shreds). Compare shapes: 肉丝 (shreds), 肉片 (slices), 肉丁 (diced cubes), 肉丸 (meatballs).',
        status: 'new'
      },
      {
        id: 'ms-10',
        hanzi: '羊肉串',
        pinyin: 'yáng ròu chuàn',
        meaning: 'Grilled lamb skewers (usually cumin-spiced)',
        notes: '羊 (lamb) + 肉 (meat) + 串 (skewer). Look for 孜然 (zī rán = cumin) with lamb.',
        status: 'new'
      },
      {
        id: 'ms-11',
        hanzi: '鸡翅',
        pinyin: 'jī chì',
        meaning: 'Chicken wings (鸡腿 = drumstick/thigh, 鸡胸 = breast)',
        notes: '鸡 (chicken) + 翅 (wing). 翅中 = middle wing section.',
        status: 'new'
      },
      {
        id: 'ms-12',
        hanzi: '毛肚',
        pinyin: 'máo dǔ',
        meaning: 'Beef omasum tripe (hotpot favorite)',
        notes: '毛 (fuzzy) + 肚 (stomach/tripe). Swished in boiling hotpot for 10 seconds for a crunchy snap; also called 百叶 (bǎi yè).',
        status: 'new'
      },
      {
        id: 'ms-13',
        hanzi: '鸭血',
        pinyin: 'yā xuè',
        meaning: 'Silky duck blood curd',
        notes: '鸭 (duck) + 血 (blood). Tofu-like jelly texture, staple in spicy Sichuan soups and 毛血旺.',
        status: 'new'
      },
      {
        id: 'ms-14',
        hanzi: '鸡胗',
        pinyin: 'jī zhēn',
        meaning: 'Chicken gizzards',
        notes: '胗 (gizzard). Firm, snappy texture; popular on BBQ skewers and spicy stir-fries (酸辣鸡胗).',
        status: 'new'
      },
      {
        id: 'ms-15',
        hanzi: '虾仁',
        pinyin: 'xiā rén',
        meaning: 'Shelled/peeled shrimp meat',
        notes: '虾 (shrimp) + 仁 (shelled kernel). If it just says 虾 (like 油焖大虾), the shell is still on!',
        status: 'new'
      },
      {
        id: 'ms-16',
        hanzi: '小龙虾',
        pinyin: 'xiǎo lóng xiā',
        meaning: 'Crawfish / crayfish (late-night street food icon)',
        notes: 'Literally "little dragon shrimp" (whereas 龙虾 lóng xiā is lobster). Famous in 麻辣 (spicy) or 十三香 (13-spice).',
        status: 'new'
      },
      {
        id: 'ms-17',
        hanzi: '鱿鱼',
        pinyin: 'yóu yú',
        meaning: 'Squid / calamari',
        notes: '鱿鱼须 (yóu yú xū) = squid tentacles, a street grill staple.',
        status: 'new'
      },
      {
        id: 'ms-18',
        hanzi: '花甲',
        pinyin: 'huā jiǎ',
        meaning: 'Clams (also called 蛤蜊 gé lí)',
        notes: 'Southern/night-market name for Manila clams, often cooked in foil with garlic & vermicelli (锡纸花甲粉).',
        status: 'new'
      },
      {
        id: 'ms-19',
        hanzi: '生蚝',
        pinyin: 'shēng háo',
        meaning: 'Oysters',
        notes: 'Usually charcoal-grilled with heaps of garlic and chili (炭烤蒜蓉生蚝).',
        status: 'new'
      },
      {
        id: 'ms-20',
        hanzi: '扇贝',
        pinyin: 'shàn bèi',
        meaning: 'Scallops',
        notes: '扇 (fan-shaped) + 贝 (shellfish). Served on the half-shell with glass noodles and garlic.',
        status: 'new'
      },
      {
        id: 'ms-21',
        hanzi: '鲈鱼',
        pinyin: 'lú yú',
        meaning: 'Sea bass / perch (mild, flaky, few tiny bones)',
        notes: 'The go-to fish to order steamed (清蒸鲈鱼) or grilled (烤鱼) when you want minimal small bones.',
        status: 'new'
      },
      {
        id: 'ms-22',
        hanzi: '午餐肉',
        pinyin: 'wǔ cān ròu',
        meaning: 'Luncheon meat / Spam slices',
        notes: '午餐 (lunch) + 肉 (meat). Classic topping in hotpot, malatang, and Chongqing noodles.',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-noodles-rice',
    name: '🍜 面食、米饭与小吃 (Noodles, Rice & Snacks)',
    category: 'menu',
    description: 'Regional noodle bowls, rice toppers, claypot rice, dumplings, and street buns across China.',
    icon: '🍜',
    cards: [
      {
        id: 'nr-1',
        hanzi: '红烧牛肉面',
        pinyin: 'hóng shāo niú ròu miàn',
        meaning: 'Soy-braised beef noodle soup',
        notes: '红烧 (soy-braised) + 牛肉 (beef) + 面 (wheat noodles). The classic comfort noodle bowl.',
        status: 'new'
      },
      {
        id: 'nr-2',
        hanzi: '炸酱面',
        pinyin: 'zhá jiàng miàn',
        meaning: 'Noodles topped with rich fried bean sauce & minced pork',
        notes: 'Note pronunciation: 炸 is zhá (2nd tone) here! Served with julienned cucumber and radish.',
        status: 'new'
      },
      {
        id: 'nr-3',
        hanzi: '担担面',
        pinyin: 'dàn dàn miàn',
        meaning: 'Sichuan Dan Dan noodles (chili oil, sesame, minced pork, preserved veggies)',
        notes: '担 (carrying pole). Originally sold by street hawkers carrying poles in Chengdu.',
        status: 'new'
      },
      {
        id: 'nr-4',
        hanzi: '重庆小面',
        pinyin: 'chóng qìng xiǎo miàn',
        meaning: 'Chongqing spicy numbing wheat noodles',
        notes: 'Don\'t be fooled by 小 (humble/simple)—it packs a fragrant punch of chili oil and roasted Sichuan pepper!',
        status: 'new'
      },
      {
        id: 'nr-5',
        hanzi: '刀削面',
        pinyin: 'dāo xiāo miàn',
        meaning: 'Knife-shaved ribbon noodles (thick, chewy center)',
        notes: '刀 (knife) + 削 (shave/pare) + 面 (noodles). Shanxi specialty with super bouncy texture.',
        status: 'new'
      },
      {
        id: 'nr-6',
        hanzi: '兰州拉面',
        pinyin: 'lán zhōu lā miàn',
        meaning: 'Lanzhou hand-pulled beef noodles in clear radish broth',
        notes: '拉 (pull/stretch). You can choose noodle thickness: 毛细 (angel hair), 二细 (medium round), 宽面 (wide belt).',
        status: 'new'
      },
      {
        id: 'nr-7',
        hanzi: '葱油拌面',
        pinyin: 'cōng yóu bàn miàn',
        meaning: 'Shanghai dry-tossed noodles with caramelized scallion oil',
        notes: '拌面 (bàn miàn) = dry sauce-tossed noodles (as opposed to 汤面 tāng miàn = soup noodles).',
        status: 'new'
      },
      {
        id: 'nr-8',
        hanzi: '干炒牛河',
        pinyin: 'gān chǎo niú hé',
        meaning: 'Wok-seared flat rice noodles with beef, bean sprouts & chives',
        notes: '河 = 河粉 (hé fěn, wide flat rice noodles). Cantonese test of a chef\'s wok skill.',
        status: 'new'
      },
      {
        id: 'nr-9',
        hanzi: '酸辣粉',
        pinyin: 'suān là fěn',
        meaning: 'Hot and sour sweet-potato glass noodles',
        notes: '粉 (fěn) = rice/starch noodles. Chewy translucent sweet-potato noodles with vinegar, chili, peanuts & cilantro.',
        status: 'new'
      },
      {
        id: 'nr-10',
        hanzi: '过桥米线',
        pinyin: 'guò qiáo mǐ xiàn',
        meaning: 'Yunnan "Crossing-the-Bridge" rice vermicelli soup',
        notes: '米线 (mǐ xiàn) = round rice noodles. Served with a piping-hot chicken soup bowl where you add raw meats & herbs.',
        status: 'new'
      },
      {
        id: 'nr-11',
        hanzi: '螺蛳粉',
        pinyin: 'luó sī fěn',
        meaning: 'Liuzhou river-snail broth rice noodles with pickled bamboo shoots',
        notes: 'Famous for its funky, pungent pickled bamboo shoot aroma (酸笋) and fiery red chili oil.',
        status: 'new'
      },
      {
        id: 'nr-12',
        hanzi: '盖浇饭',
        pinyin: 'gài jiāo fàn',
        meaning: 'One-plate rice topped with a freshly stir-fried dish & sauce',
        notes: '盖 (cover/top) + 浇 (ladle sauce over) + 饭 (rice). Often shortened to 盖饭 (gài fàn) for quick lunches.',
        status: 'new'
      },
      {
        id: 'nr-13',
        hanzi: '腊味煲仔饭',
        pinyin: 'là wèi bāo zǎi fàn',
        meaning: 'Cantonese claypot rice with cured sausages & crispy scorched rice crust',
        notes: '腊味 (cured meats/sausage) + 煲仔 (little claypot) + 饭 (rice). Best part is the 锅巴 (guō bā = crispy bottom crust)!',
        status: 'new'
      },
      {
        id: 'nr-14',
        hanzi: '卤肉饭',
        pinyin: 'lǔ ròu fàn',
        meaning: 'Taiwanese-style braised minced pork belly over rice',
        notes: '卤肉 (spiced soy-braised pork) + 饭 (rice). Rich, savory, usually served with a braised egg (卤蛋).',
        status: 'new'
      },
      {
        id: 'nr-15',
        hanzi: '扬州炒饭',
        pinyin: 'yáng zhōu chǎo fàn',
        meaning: 'Yangzhou fried rice (egg, shrimp, diced char siu pork, peas)',
        notes: '炒饭 (chǎo fàn) = fried rice; 白米饭 (bái mǐ fàn) = plain steamed white rice.',
        status: 'new'
      },
      {
        id: 'nr-16',
        hanzi: '小笼包',
        pinyin: 'xiǎo lóng bāo',
        meaning: 'Steamed soup dumplings in bamboo basket',
        notes: '小 (small) + 笼 (steamer basket) + 包 (bun). Filled with hot savory pork broth (汤汁).',
        status: 'new'
      },
      {
        id: 'nr-17',
        hanzi: '生煎包',
        pinyin: 'shēng jiān bāo',
        meaning: 'Pan-fried crispy-bottom juicy pork buns',
        notes: '生煎 (pan-fried from raw) + 包 (bun). Topped with black sesame and scallions; watch out for hot soup inside!',
        status: 'new'
      },
      {
        id: 'nr-18',
        hanzi: '红油抄手',
        pinyin: 'hóng yóu chāo shǒu',
        meaning: 'Sichuan folded wontons in aromatic sweet-spicy chili oil',
        notes: '抄手 (chāo shǒu) is the Sichuan word for 馄饨 (hún tun = wonton), named after how the wrapper folds like crossed arms.',
        status: 'new'
      },
      {
        id: 'nr-19',
        hanzi: '鲜肉馄饨',
        pinyin: 'xiān ròu hún tun',
        meaning: 'Fresh pork wonton soup',
        notes: '鲜肉 (fresh pork) + 馄饨 (wontons). Note: 水饺 (shuǐ jiǎo) = boiled dumplings, 蒸饺 (zhēng jiǎo) = steamed dumplings.',
        status: 'new'
      },
      {
        id: 'nr-20',
        hanzi: '锅贴',
        pinyin: 'guō tiē',
        meaning: 'Potstickers (crispy-skirt pan-fried dumplings)',
        notes: '锅 (wok/pan) + 贴 (stick to). Long open-ended dumplings seared to a golden lace crust.',
        status: 'new'
      },
      {
        id: 'nr-21',
        hanzi: '肉夹馍',
        pinyin: 'ròu jiā mó',
        meaning: 'Xi\'an crispy flatbread stuffed with spiced chopped braised pork',
        notes: 'Literally "meat 夹 (jiā, sandwiched in) flatbread"—the Chinese burger!',
        status: 'new'
      },
      {
        id: 'nr-22',
        hanzi: '韭菜盒子',
        pinyin: 'jiǔ cài hé zi',
        meaning: 'Pan-fried crispy pockets stuffed with garlic chives, egg & vermicelli',
        notes: '韭菜 (garlic chives) + 盒子 (little box/turnover). Classic northern street breakfast/snack.',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-bubble-tea',
    name: '🧋 奶茶与饮品点单 (Bubble Tea & Drinks)',
    category: 'menu',
    description: 'Tea bases, milk styles, boba toppings, fruit teas, and ice/sweetness customization levels at Heytea, Chagee, Nayuki, and Mixue.',
    icon: '🧋',
    cards: [
      {
        id: 'bt-1',
        hanzi: '珍珠奶茶',
        pinyin: 'zhēn zhū nǎi chá',
        meaning: 'Classic pearl (tapioca boba) milk tea',
        notes: '珍珠 (pearls) + 奶茶 (milk tea). Sometimes called 波霸奶茶 (bō bà = large boba).',
        status: 'new'
      },
      {
        id: 'bt-2',
        hanzi: '芋泥波波',
        pinyin: 'yù ní bō bō',
        meaning: 'Mashed taro paste with boba milk tea',
        notes: '芋 (taro) + 泥 (mashed paste) + 波波 (boba balls). Rich, creamy purple taro lining the cup.',
        status: 'new'
      },
      {
        id: 'bt-3',
        hanzi: '杨枝甘露',
        pinyin: 'yáng zhī gān lù',
        meaning: 'Mango pomelo sago with coconut milk',
        notes: 'Classic Hong Kong dessert turned #1 fruit drink in China (mango puree, grapefruit/pomelo pulp, sago pearls, coconut).',
        status: 'new'
      },
      {
        id: 'bt-4',
        hanzi: '芝士奶盖',
        pinyin: 'zhī shì nǎi gài',
        meaning: 'Salted cream-cheese foam cap',
        notes: '芝士 (cheese) + 奶盖 (milk lid/foam). Whipped savory-sweet cream layered over fresh fruit or oolong tea.',
        status: 'new'
      },
      {
        id: 'bt-5',
        hanzi: '鸭屎香柠檬茶',
        pinyin: 'yā shǐ xiāng níng méng chá',
        meaning: 'Dancong floral oolong hand-smashed lemon tea',
        notes: 'Literally "Duck Shit Aroma"—a prized Phoenix Mountain oolong tea with honeysuckle floral notes, zero actual duck!',
        status: 'new'
      },
      {
        id: 'bt-6',
        hanzi: '茉莉绿茶',
        pinyin: 'mò lì lǜ chá',
        meaning: 'Jasmine green tea (often used as light milk-tea base like 伯牙绝弦)',
        notes: '茉莉 (jasmine flower) + 绿茶 (green tea).',
        status: 'new'
      },
      {
        id: 'bt-7',
        hanzi: '四季春',
        pinyin: 'sì jì chūn',
        meaning: 'Four Seasons Spring oolong tea (light, floral, refreshing)',
        notes: '四季 (four seasons) + 春 (spring). One of the most popular pure tea bases.',
        status: 'new'
      },
      {
        id: 'bt-8',
        hanzi: '铁观音',
        pinyin: 'tiě guān yīn',
        meaning: 'Tieguanyin ("Iron Goddess") roasted oolong tea',
        notes: 'Medium-roasted, nutty and orchid-like oolong base.',
        status: 'new'
      },
      {
        id: 'bt-9',
        hanzi: '大红袍',
        pinyin: 'dà hóng páo',
        meaning: '"Big Red Robe" Wuyi rock oolong tea (deep, roasted, mineral)',
        notes: 'Strong, smoky, dark-roasted tea base that pairs great with rich milk.',
        status: 'new'
      },
      {
        id: 'bt-10',
        hanzi: '烧仙草',
        pinyin: 'shāo xiān cǎo',
        meaning: 'Herbal grass jelly (or milk tea loaded with grass jelly, peanuts, red bean & taro balls)',
        notes: '仙草 (xiān cǎo) = grass jelly topping.',
        status: 'new'
      },
      {
        id: 'bt-11',
        hanzi: '脆波波',
        pinyin: 'cuì bō bō',
        meaning: 'Crispy crystal boba / agar boba (also called 寒天晶球)',
        notes: '脆 (crunchy/snappy) + 波波 (boba). Translucent, low-calorie konjac/agar pearls used in fruit teas.',
        status: 'new'
      },
      {
        id: 'bt-12',
        hanzi: '椰果',
        pinyin: 'yē guǒ',
        meaning: 'Coconut jelly cubes (nata de coco)',
        notes: '椰 (coconut) + 果 (fruit/jelly). Chewy rectangular coconut gel pieces.',
        status: 'new'
      },
      {
        id: 'bt-13',
        hanzi: '芋圆',
        pinyin: 'yù yuán',
        meaning: 'Chewy taro balls',
        notes: '芋 (taro) + 圆 (round dumplings/balls). Often mini-sized as 小芋圆.',
        status: 'new'
      },
      {
        id: 'bt-14',
        hanzi: '红豆',
        pinyin: 'hóng dòu',
        meaning: 'Sweetened azuki red beans',
        notes: '红 (red) + 豆 (bean). Compare 绿豆 (lǜ dòu = mung bean).',
        status: 'new'
      },
      {
        id: 'bt-15',
        hanzi: '燕麦奶',
        pinyin: 'yàn mài nǎi',
        meaning: 'Oat milk (dairy-free milk alternative)',
        notes: '燕麦 (oats) + 奶 (milk). Also 椰奶 / 生椰 (yē nǎi / shēng yē = fresh coconut milk).',
        status: 'new'
      },
      {
        id: 'bt-16',
        hanzi: '厚乳拿铁',
        pinyin: 'hòu rǔ ná tiě',
        meaning: 'Rich ultra-filtered thick-milk latte',
        notes: '厚乳 (thick rich milk) + 拿铁 (latte). Also 生椰拿铁 (shēng yē ná tiě = coconut latte, Luckin Coffee\'s #1 hit).',
        status: 'new'
      },
      {
        id: 'bt-17',
        hanzi: '冰美式',
        pinyin: 'bīng měi shì',
        meaning: 'Iced Americano coffee',
        notes: '冰 (iced) + 美式 (American-style).',
        status: 'new'
      },
      {
        id: 'bt-18',
        hanzi: '正常冰',
        pinyin: 'zhèng cháng bīng',
        meaning: 'Regular ice',
        notes: '正常 (normal/standard) + 冰 (ice). Also called 标准冰 (biāo zhǔn bīng).',
        status: 'new'
      },
      {
        id: 'bt-19',
        hanzi: '少冰',
        pinyin: 'shǎo bīng',
        meaning: 'Less ice',
        notes: '少 (less) + 冰 (ice).',
        status: 'new'
      },
      {
        id: 'bt-20',
        hanzi: '去冰',
        pinyin: 'qù bīng',
        meaning: 'No ice (chilled without ice cubes)',
        notes: '去 (remove) + 冰 (ice). Compare 常温 (cháng wēn = room temperature) and 热饮 (rè yǐn = hot drink).',
        status: 'new'
      },
      {
        id: 'bt-21',
        hanzi: '五分糖',
        pinyin: 'wǔ fēn táng',
        meaning: '50% sweetness (half sugar)',
        notes: 'Scale: 全糖 (100%), 七分糖 (70%), 五分糖/半糖 (50%), 三分糖/微糖 (30%).',
        status: 'new'
      },
      {
        id: 'bt-22',
        hanzi: '不另外加糖',
        pinyin: 'bù lìng wài jiā táng',
        meaning: 'No added sugar (0% extra syrup)',
        notes: '不 (not) + 另外 (additionally) + 加 (add) + 糖 (sugar). Used on mini-program ordering screens.',
        status: 'new'
      }
    ]
  },
  {
    id: 'deck-classic-dishes',
    name: '🥘 中国餐厅必点名菜 (Classic Dishes)',
    category: 'menu',
    description: '20 iconic restaurant dishes found across China so you can immediately read the signature section of any menu.',
    icon: '🥘',
    cards: [
      {
        id: 'cd-1',
        hanzi: '宫保鸡丁',
        pinyin: 'gōng bǎo jī dīng',
        meaning: 'Kung Pao Chicken (diced chicken, roasted peanuts, dried chilies, sweet-sour-savory glaze)',
        notes: '鸡丁 = diced chicken cubes.',
        status: 'new'
      },
      {
        id: 'cd-2',
        hanzi: '鱼香肉丝',
        pinyin: 'yú xiāng ròu sī',
        meaning: 'Shredded pork in sweet-sour-garlic-chili sauce (with wood-ear mushrooms & bamboo shoots)',
        notes: '鱼香 (garlic-pickled chili-vinegar flavor, no fish) + 肉丝 (shredded pork).',
        status: 'new'
      },
      {
        id: 'cd-3',
        hanzi: '麻婆豆腐',
        pinyin: 'má pó dòu fu',
        meaning: 'Mapo Tofu (silken tofu braised in spicy chili bean paste, minced meat & Sichuan pepper)',
        notes: '豆腐 (dòu fu) = tofu.',
        status: 'new'
      },
      {
        id: 'cd-4',
        hanzi: '回锅肉',
        pinyin: 'huí guō ròu',
        meaning: 'Twice-cooked pork belly (simmered then wok-seared with chili bean paste & garlic sprouts (蒜苗))',
        notes: '回锅 = "return to the wok". Sichuan\'s #1 homestyle pork dish.',
        status: 'new'
      },
      {
        id: 'cd-5',
        hanzi: '水煮牛肉',
        pinyin: 'shuǐ zhǔ niú ròu',
        meaning: 'Tender beef slices poached in fiery chili and Sichuan peppercorn broth over veggies',
        notes: 'Also 水煮鱼 (shuǐ zhǔ yú = poached fish fillets in chili oil).',
        status: 'new'
      },
      {
        id: 'cd-6',
        hanzi: '酸菜鱼',
        pinyin: 'suān cài yú',
        meaning: 'Sliced fish fillets in tangy pickled mustard greens broth',
        notes: '酸菜 (pickled mustard greens) + 鱼 (fish). Huge specialty chain dish across China (e.g. 太二酸菜鱼).',
        status: 'new'
      },
      {
        id: 'cd-7',
        hanzi: '重庆辣子鸡',
        pinyin: 'chóng qìng là zi jī',
        meaning: 'Crispy diced chicken wok-tossed in a mountain of dried red chilies & peppercorns',
        notes: 'Fun menu dish where you hunt for crispy chicken pieces hidden among fragrant chilies.',
        status: 'new'
      },
      {
        id: 'cd-8',
        hanzi: '小炒黄牛肉',
        pinyin: 'xiǎo chǎo huáng niú ròu',
        meaning: 'Hunan flash stir-fried beef with fresh red/green chilies, garlic & cilantro',
        notes: 'Signature dish of Hunan (湘菜) restaurants—intense wok aroma and fresh chili heat.',
        status: 'new'
      },
      {
        id: 'cd-9',
        hanzi: '地三鲜',
        pinyin: 'dì sān xiān',
        meaning: 'Braised eggplant, potato, and green bell pepper in savory garlic soy glaze',
        notes: 'Literally "Three Earth Treasures" (茄子 eggplant + 土豆 potato + 青椒 green pepper). Northeastern classic.',
        status: 'new'
      },
      {
        id: 'cd-10',
        hanzi: '干煸四季豆',
        pinyin: 'gān biān sì jì dòu',
        meaning: 'Dry-fried blistered green beans with minced pork, preserved veggies & chilies',
        notes: '四季豆 (sì jì dòu) = string beans ("four-season beans").',
        status: 'new'
      },
      {
        id: 'cd-11',
        hanzi: '番茄炒蛋',
        pinyin: 'fān qié chǎo dàn',
        meaning: 'Stir-fried tomato and fluffy scrambled eggs (also written 西红柿炒鸡蛋)',
        notes: '番茄 (fān qié) and 西红柿 (xī hóng shì) both mean tomato!',
        status: 'new'
      },
      {
        id: 'cd-12',
        hanzi: '梅菜扣肉',
        pinyin: 'méi cài kòu ròu',
        meaning: 'Melt-in-mouth steamed pork belly over aromatic preserved mustard greens',
        notes: '梅菜 (sweet preserved greens) + 扣肉 (steamed inverted pork belly).',
        status: 'new'
      },
      {
        id: 'cd-13',
        hanzi: '糖醋里脊',
        pinyin: 'táng cù lǐ jǐ',
        meaning: 'Crispy battered pork tenderloin strips in sweet and sour glaze',
        notes: '糖醋 (sweet & sour) + 里脊 (tenderloin).',
        status: 'new'
      },
      {
        id: 'cd-14',
        hanzi: '白切鸡',
        pinyin: 'bái qiē jī',
        meaning: 'Cantonese poached free-range chicken served with ginger-scallion oil dip',
        notes: '白切 (plain poached & chopped) + 鸡 (chicken).',
        status: 'new'
      },
      {
        id: 'cd-15',
        hanzi: '北京烤鸭',
        pinyin: 'běi jīng kǎo yā',
        meaning: 'Peking Roast Duck (crispy skin wrapped in thin pancakes with scallion & sweet bean sauce)',
        notes: '烤鸭 (kǎo yā) = roast duck.',
        status: 'new'
      },
      {
        id: 'cd-16',
        hanzi: '东坡肉',
        pinyin: 'dōng pō ròu',
        meaning: 'Hangzhou slow-braised glazed pork belly square',
        notes: 'Named after Song dynasty poet & gastronome Su Dongpo (苏东坡).',
        status: 'new'
      },
      {
        id: 'cd-17',
        hanzi: '蒜蓉粉丝蒸扇贝',
        pinyin: 'suàn róng fěn sī zhēng shàn bèi',
        meaning: 'Steamed scallops on the half-shell with glass vermicelli and golden minced garlic',
        notes: 'Decode the 7 characters: 蒜蓉 (garlic) + 粉丝 (vermicelli) + 蒸 (steamed) + 扇贝 (scallops)!',
        status: 'new'
      },
      {
        id: 'cd-18',
        hanzi: '手撕包菜',
        pinyin: 'shǒu sī bāo cài',
        meaning: 'Wok-charred hand-torn cabbage with pork belly slices, garlic & dried chilies',
        notes: '手撕 (hand-torn) + 包菜 (cabbage, also called 卷心菜).',
        status: 'new'
      },
      {
        id: 'cd-19',
        hanzi: '酸辣土豆丝',
        pinyin: 'suān là tǔ dòu sī',
        meaning: 'Crisp stir-fried julienned potato strips with vinegar and dried chilies',
        notes: '土豆 (potato) + 丝 (shredded strips).',
        status: 'new'
      },
      {
        id: 'cd-20',
        hanzi: '皮蛋瘦肉粥',
        pinyin: 'pí dàn shòu ròu zhōu',
        meaning: 'Savory rice congee with century egg and tender lean pork strips',
        notes: '皮蛋 (century egg) + 瘦肉 (lean pork) + 粥 (rice porridge/congee).',
        status: 'new'
      }
    ]
  }
];
