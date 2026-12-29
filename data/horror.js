(function () {
  'use strict';
  var H = {
    id: 'horror', icon: '🧟', name: { zh: '恐怖游戏 · 生化危机式', en: 'Horror · RE-style' },
    tagline: { zh: '单章废弃学校恐怖逃亡：找线索、找钥匙、解谜、被追猎、逃出生天；模型/画面/光影/音质全部拉到超新星核爆级。', en: 'Single-chapter abandoned-school survival horror: find clues, keys, solve puzzles, get hunted and escape — models, lighting, audio maxed to supernova level.' },
    defaults: {
      perspective: '第一人称', chapters: '单章', locations: ['废弃学校'],
      areas: ['校门/操场', '教学楼大厅', '走廊', '多间教室', '老师办公室', '厕所', '图书馆', '音乐室/美术室', '医务室', '体育馆', '食堂', '天台', '地下室锅炉房/配电室', '储物间', '楼梯间'],
      goals: ['找钥匙', '找线索文档', '密码解谜', '恢复供电', '躲避追猎', '最终逃亡'],
      survival: ['有限背包', '存档点', '手电筒电量', '恐惧/心跳值'],
      enemies: ['追踪者 Stalker'],
      scares: ['跳跃惊吓', '脚本事件', '追逐战', '躲藏点', '突然断电', '镜中倒影', '广播/电话'],
      tier: 'supernova',
      lighting: ['Path Tracing 1024/4096 采样', 'MegaLights 十万/百万级动态光源', '体积光柱含尘埃', '手电筒体积光束', '积水镜面反射', '闪电照亮走廊', '暴雨雷电', 'HDR10/ACES 电影调色', '暗角/色散/胶片颗粒/镜头脏污', '拍照模式/Path Tracing 截图'],
      vfx: ['高压电弧', '闪电链', '球状闪电', '空气电离', '静电尘埃', '短路爆闪', '变压器爆炸放电', '垂落电线电火花', '电视雪花/雪花噪点', 'EMP 电磁脉冲', 'Niagara 流体/火焰/烟雾/蒸汽/火花/余烬/碎屑/玻璃渣/落叶/飞纸/雨滴涟漪/灰尘/飞蛾/血雾/冷气白雾', '幽灵粒子/黑雾触手'],
      audio: ['24-bit/96kHz 无损音源', '7.1.4 声道 / Dolby Atmos 风格', 'HRTF 双耳耳机渲染', '光线追踪房间声学 / 卷积混响', '声音反射/衍射/遮挡', '材质脚步切换', 'MetaSounds 程序化音效', 'Quartz 节拍同步', '自适应动态恐怖配乐', '18Hz 次声波压迫感', '心跳/呼吸随恐惧值变化', '楼上弹珠/课桌摩擦/门自己关/电话铃/广播电流', '低语/尖叫/八音盒走调/钢琴单音', 'AI 语音/怪物咆哮/异常变调人声', '音画同步 ≤ 20ms', '无爆音/削波/底噪', '音量分类设置（主/音乐/音效/环境/语音/UI）', '耳机声像定位验收'],
      charFacesOn: true, charFaces: 30000000, sceneFacesOn: true, sceneFaces: 100000000000,
      propFacesOn: true, propFaces: 5000000, buildingFacesOn: true, buildingFaces: 500000000,
      mqFit: true, mqGapMM: 0, mqEmbedCM: 2, mqAudit: true,
      detail: ''
    },
    fields: [
      { id: 'perspective', type: 'radio', title: { zh: '视角', en: 'Perspective' }, options: [['第一人称', '第一人称', 'First person'], ['第三人称越肩', '第三人称越肩', 'Third-person over-the-shoulder'], ['固定镜头', '固定镜头', 'Fixed camera']] },
      { id: 'chapters', type: 'radio', title: { zh: '章节', en: 'Chapters' }, options: [['单章', '单章', 'Single chapter'], ['三章', '三章', 'Three chapters']] },
      { id: 'locations', type: 'chips', title: { zh: '恐怖地点', en: 'Location' }, options: [['废弃学校', '废弃学校', 'Abandoned school'], ['废弃医院', '废弃医院', 'Abandoned hospital'], ['阴森洋馆', '阴森洋馆', 'Gloomy mansion'], ['废弃孤儿院', '废弃孤儿院', 'Orphanage'], ['地下实验室', '地下实验室', 'Underground lab'], ['老旧宿舍楼', '老旧宿舍楼', 'Old dormitory']] },
      { id: 'areas', type: 'chips', title: { zh: '可探索区域', en: 'Explorable areas' }, options: [
        ['校门/操场', '校门/操场', 'Gate / playground'], ['教学楼大厅', '教学楼大厅', 'Main hall'], ['走廊', '走廊', 'Corridors'], ['多间教室', '多间教室', 'Classrooms'], ['老师办公室', '老师办公室', 'Teachers office'],
        ['厕所', '厕所', 'Restrooms'], ['图书馆', '图书馆', 'Library'], ['音乐室/美术室', '音乐室/美术室', 'Music / art room'], ['医务室', '医务室', 'Infirmary'], ['体育馆', '体育馆', 'Gym'],
        ['食堂', '食堂', 'Cafeteria'], ['天台', '天台', 'Rooftop'], ['地下室锅炉房/配电室', '地下室锅炉房/配电室', 'Basement boiler / power room'], ['储物间', '储物间', 'Storage'], ['楼梯间', '楼梯间', 'Stairwells']
      ]},
      { id: 'goals', type: 'chips', title: { zh: '目标与玩法', en: 'Goals & gameplay' }, options: [
        ['找钥匙', '找钥匙', 'Find keys'], ['找线索文档', '找线索文档', 'Find clue documents'], ['密码解谜', '密码解谜', 'Code puzzles'], ['门禁卡', '门禁卡', 'Keycards'], ['解谜机关', '解谜机关', 'Puzzle mechanisms'],
        ['恢复供电', '恢复供电', 'Restore power'], ['躲避追猎', '躲避追猎', 'Evade the hunter'], ['可战斗', '可战斗', 'Combat allowed'], ['最终逃亡', '最终逃亡', 'Final escape'], ['完整剧情结局', '完整剧情结局', 'Full story ending']
      ]},
      { id: 'survival', type: 'chips', title: { zh: '生存系统', en: 'Survival systems' }, options: [
        ['有限背包', '有限背包', 'Limited inventory'], ['物品合成', '物品合成', 'Item crafting'], ['有限弹药/电池', '有限弹药/电池', 'Limited ammo/battery'], ['存档点', '存档点', 'Save points'],
        ['手电筒电量', '手电筒电量', 'Flashlight battery'], ['体力限制', '体力限制', 'Stamina'], ['恐惧/心跳值', '恐惧/心跳值', 'Fear / heartbeat meter']
      ]},
      { id: 'enemies', type: 'chips', title: { zh: '敌人类型', en: 'Enemies' }, options: [
        ['游荡者', '游荡者', 'Wanderers'], ['追踪者 Stalker', '追踪者 Stalker', 'Stalker'], ['最终 Boss', '最终 Boss', 'Final boss'], ['群体尸潮', '群体尸潮', 'Horde'], ['心理幻影', '心理幻影', 'Psychological apparitions']
      ]},
      { id: 'scares', type: 'chips', title: { zh: '恐怖演出', en: 'Horror set-pieces' }, options: [
        ['跳跃惊吓', '跳跃惊吓', 'Jump scares'], ['脚本事件', '脚本事件', 'Scripted events'], ['追逐战', '追逐战', 'Chase sequences'], ['躲藏点', '躲藏点', 'Hiding spots'], ['突然断电', '突然断电', 'Sudden blackout'],
        ['镜中倒影', '镜中倒影', 'Mirror reflections'], ['广播/电话', '广播/电话', 'PA / phone calls'], ['环境叙事', '环境叙事', 'Environmental storytelling']
      ]},
      { id: 'tier', type: 'radio', title: { zh: '堆料档位', en: 'Stacking tier' }, hint: { zh: 'Level 4 超新星 = 模型/画面/光影/音质/放电特效再往上爆炸一级。', en: 'Level 4 Supernova = one more explosive tier for models, visuals, lighting, audio and electric-discharge VFX.' }, options: [
        ['explode', '超爆炸', 'Ultra-Explosive'], ['nuke', '核爆', 'Nuke'], ['bigbang', '宇宙大爆炸 Level 3', 'Big Bang Lv3'], ['supernova', '超新星 Level 4 终极爆炸（电弧/闪电/等离子全开）', 'Supernova Lv4 (arc/lightning/plasma maxed)']
      ]},
      { id: 'lighting', type: 'chips', title: { zh: '核爆光影', en: 'Explosive lighting' }, options: [
        ['Path Tracing 1024/4096 采样', 'Path Tracing 1024/4096 采样', 'Path tracing 1024/4096 spp'], ['MegaLights 十万/百万级动态光源', 'MegaLights 十万/百万级动态光源', 'MegaLights 100k–1M dynamic lights'], ['16K VSM 阴影', '16K VSM 阴影', '16K VSM shadows'],
        ['硬件光追阴影/反射/折射/AO', '硬件光追阴影/反射/折射/AO', 'Hardware RT shadows/reflections/refraction/AO'], ['体积光柱含尘埃', '体积光柱含尘埃', 'Volumetric beams with dust'], ['手电筒体积光束', '手电筒体积光束', 'Volumetric flashlight beam'],
        ['积水镜面反射', '积水镜面反射', 'Mirror puddle reflections'], ['闪电照亮走廊', '闪电照亮走廊', 'Lightning-lit corridors'], ['暴雨雷电', '暴雨雷电', 'Heavy rain & thunderstorm'], ['烛光/打火机', '烛光/打火机', 'Candle / lighter'],
        ['电视雪花冷光', '电视雪花冷光', 'TV static blue light'], ['血红出口指示灯', '血红出口指示灯', 'Blood-red exit signs'], ['月光穿窗', '月光穿窗', 'Moonlight through windows'], ['焦散', '焦散', 'Caustics'],
        ['HDR10/ACES 电影调色', 'HDR10/ACES 电影调色', 'HDR10 / ACES grading'], ['暗角/色散/胶片颗粒/镜头脏污', '暗角/色散/胶片颗粒/镜头脏污', 'Vignette / aberration / grain / lens dirt'], ['4K/8K 120fps 目标', '4K/8K 120fps 目标', '4K/8K 120fps target'], ['拍照模式/Path Tracing 截图', '拍照模式/Path Tracing 截图', 'Photo mode / path-traced screenshots']
      ]},
      { id: 'vfx', type: 'chips', title: { zh: '放电 / 粒子爆炸', en: 'Electric discharge / VFX explosion' }, options: [
        ['高压电弧', '高压电弧', 'High-voltage arcs'], ['闪电链', '闪电链', 'Chain lightning'], ['球状闪电', '球状闪电', 'Ball lightning'], ['等离子体', '等离子体', 'Plasma'],
        ['空气电离', '空气电离', 'Air ionization'], ['静电尘埃', '静电尘埃', 'Static dust'], ['短路爆闪', '短路爆闪', 'Short-circuit flashes'], ['变压器爆炸放电', '变压器爆炸放电', 'Transformer explosion discharge'],
        ['垂落电线电火花', '垂落电线电火花', 'Dangling live wires sparking'], ['电视雪花/雪花噪点', '电视雪花/雪花噪点', 'TV static / noise'], ['EMP 电磁脉冲', 'EMP 电磁脉冲', 'EMP pulse'],
        ['Niagara 流体/火焰/烟雾/蒸汽/火花/余烬/碎屑/玻璃渣/落叶/飞纸/雨滴涟漪/灰尘/飞蛾/血雾/冷气白雾', 'Niagara 流体/火焰/烟雾/蒸汽/火花/余烬/碎屑/玻璃渣/落叶/飞纸/雨滴涟漪/灰尘/飞蛾/血雾/冷气白雾', 'Niagara fluids / fire / smoke / steam / sparks / embers / debris / glass shards / leaves / paper / rain ripples / dust / moths / blood mist / cold breath'],
        ['幽灵粒子/黑雾触手', '幽灵粒子/黑雾触手', 'Ghost particles / black mist tendrils']
      ]},
      { id: 'audio', type: 'chips', title: { zh: '音质与音频模型', en: 'Audio quality & audio models' }, options: [
        ['24-bit/96kHz 无损音源', '24-bit/96kHz 无损音源', '24-bit/96kHz lossless audio'], ['7.1.4 声道 / Dolby Atmos 风格', '7.1.4 声道 / Dolby Atmos 风格', '7.1.4 / Dolby Atmos style'],
        ['HRTF 双耳耳机渲染', 'HRTF 双耳耳机渲染', 'Binaural HRTF rendering'], ['光线追踪房间声学 / 卷积混响', '光线追踪房间声学 / 卷积混响', 'Ray-traced room acoustics / convolution reverb'],
        ['声音反射/衍射/遮挡', '声音反射/衍射/遮挡', 'Sound reflection / diffraction / occlusion'], ['材质脚步切换', '材质脚步切换', 'Material-aware footsteps'],
        ['MetaSounds 程序化音效', 'MetaSounds 程序化音效', 'MetaSounds procedural SFX'], ['Quartz 节拍同步', 'Quartz 节拍同步', 'Quartz beat sync'], ['自适应动态恐怖配乐', '自适应动态恐怖配乐', 'Adaptive horror score'],
        ['18Hz 次声波压迫感', '18Hz 次声波压迫感', '18Hz infrasound pressure'], ['心跳/呼吸随恐惧值变化', '心跳/呼吸随恐惧值变化', 'Heartbeat/breath tied to fear'], ['楼上弹珠/课桌摩擦/门自己关/电话铃/广播电流', '楼上弹珠/课桌摩擦/门自己关/电话铃/广播电流', 'Upstairs marbles / desk scrape / doors closing / phone / PA static'],
        ['低语/尖叫/八音盒走调/钢琴单音', '低语/尖叫/八音盒走调/钢琴单音', 'Whispers / screams / detuned music box / piano notes'], ['AI 语音/怪物咆哮/异常变调人声', 'AI 语音/怪物咆哮/异常变调人声', 'AI voice / monster growls / pitch-shifted voices'],
        ['音画同步 ≤ 20ms', '音画同步 ≤ 20ms', 'A/V sync ≤ 20ms'], ['无爆音/削波/底噪', '无爆音/削波/底噪', 'No clipping / noise / pops'], ['音量分类设置（主/音乐/音效/环境/语音/UI）', '音量分类设置（主/音乐/音效/环境/语音/UI）', 'Per-bus volume settings (master/music/SFX/ambience/voice/UI)'],
        ['耳机声像定位验收', '耳机声像定位验收', 'Headphone localization acceptance']
      ]},
      { id: 'charFacesOn', type: 'toggle', title: { zh: '主角/怪物面数硬指标', en: 'Character / monster polycount requirement' }, hint: { zh: '默认随档位自动：超爆炸 1000 万、核爆 5000 万、宇宙大爆炸 5000 万–1 亿、超新星 1 亿–3 亿；可手动改数值。', en: 'Tier sets the baseline; you can override.' } },
      { id: 'charFaces', type: 'number', title: { zh: '主角/怪物三角面 ≥', en: 'Protagonist/monster triangles ≥' }, default: 30000000, when: function (s) { return s.charFacesOn; } },
      { id: 'sceneFacesOn', type: 'toggle', title: { zh: '场景总面数硬指标', en: 'Scene total polycount requirement' } },
      { id: 'sceneFaces', type: 'number', title: { zh: '场景总三角面 ≥', en: 'Scene total triangles ≥' }, default: 100000000000, when: function (s) { return s.sceneFacesOn; } },
      { id: 'propFacesOn', type: 'toggle', title: { zh: '单个小道具面数下限', en: 'Min triangles per small prop' } },
      { id: 'propFaces', type: 'number', title: { zh: '单个小道具三角面 ≥', en: 'Small prop triangles ≥' }, default: 5000000, when: function (s) { return s.propFacesOn; } },
      { id: 'buildingFacesOn', type: 'toggle', title: { zh: '单个建筑/大型结构面数下限', en: 'Min triangles per building/large structure' } },
      { id: 'buildingFaces', type: 'number', title: { zh: '单个建筑三角面 ≥', en: 'Building triangles ≥' }, default: 500000000, when: function (s) { return s.buildingFacesOn; } },
      { id: 'mqFit', type: 'toggle', title: { zh: '零悬浮 · 零穿模 · 零漏光（贴地贴墙 / 固定件 / 墙厚楼板门窗框 / 物理校验 / 1:1 比例）', en: 'Zero floating · zero clipping · zero light leaks' }, hint: { zh: '所有物体必须有真实支撑/固定件；凸包穿模检测为 0。', en: 'Everything must rest on real supports/mounts; clipping = 0.' } },
      { id: 'mqGapMM', type: 'number', title: { zh: '最大允许悬浮间隙（mm）', en: 'Max floating gap (mm)' }, default: 0, when: function (s) { return s.mqFit; } },
      { id: 'mqEmbedCM', type: 'number', title: { zh: '最大允许嵌入深度（cm）', en: 'Max embedding (cm)' }, default: 2, when: function (s) { return s.mqFit; } },
      { id: 'mqAudit', type: 'toggle', title: { zh: '全场景自动审计 + 360° 验收截图（全项目必须为 0）', en: 'Full-scene automated audit + 360° acceptance screenshots (all zero)' } },
      { id: 'detail', type: 'textarea', title: { zh: '补充剧情/细节要求（自由填写）', en: 'Extra story / detail requirements' }, placeholder: { zh: '例如：主角是来找失踪妹妹的高中生，学校每当午夜停电会切换成里世界……', en: 'e.g. protagonist searching for missing sister; school shifts at midnight blackout...' } }
    ],
    build: function (s, lang) {
      var en = lang === 'en';
      var G = function (a) { return (a || []).map(function (x) { return en ? (window.PM_EN[x] || x) : x; }); };
      var join = function (a) { return G(a).join(en ? ', ' : '、'); };
      var fmtN = function (n) { n = Number(n) || 0; return en ? n.toLocaleString('en-US') : (n >= 100000000 ? (n / 100000000).toLocaleString('en-US') + ' 亿' : n >= 10000 ? (n / 10000).toLocaleString('en-US') + ' 万' : String(n)); };
      var L = [];
      L.push(en ? '【Task】Make a survival horror game in Resident Evil style — ' + s.perspective + ', ' + s.chapters + '.' : '【任务】制作一款生化危机（Resident Evil）式生存恐怖游戏：' + s.perspective + '，' + s.chapters + '。');
      L.push(en ? 'Setting: ' + join(s.locations) + (s.areas.length ? '. Explorable areas: ' + join(s.areas) + '.' : '.') : '地点：' + join(s.locations) + (s.areas.length ? '。可探索区域：' + join(s.areas) + '。' : '。'));
      L.push(en ? 'Core loop: explore the dark abandoned school → find keys / clue documents / keycards → solve puzzles → restore power → get hunted → final escape; complete playable story from start to ending.' : '核心流程：在灰暗废弃学校里探索 → 搜集钥匙/线索文档/门禁卡 → 解谜 → 恢复供电 → 被追猎躲藏 → 最终逃亡；必须有从头玩到结局的完整流程与剧情。');
      if (s.goals.length) L.push((en ? 'Goals & gameplay: ' : '目标与玩法：') + join(s.goals) + (en ? '.' : '。'));
      if (s.survival.length) L.push((en ? 'Survival systems: ' : '生存系统：') + join(s.survival) + (en ? '.' : '。'));
      if (s.enemies.length) L.push((en ? 'Enemies: ' : '敌人类型：') + join(s.enemies) + (en ? '.' : '。'));
      if (s.scares.length) L.push((en ? 'Horror set-pieces: ' : '恐怖演出：') + join(s.scares) + (en ? '.' : '。'));

      L.push('');
      L.push(en ? '【Scene: dark abandoned school, maximum horror atmosphere】' : '【场景：灰暗废弃学校，恐怖氛围爆炸】');
      L.push(en ? 'Peeling paint, mold, water stains, dried blood, graffiti, overturned desks, broken lockers, shattered glass, scattered notebooks, dead emergency lights, flickering fluorescent tubes, dripping pipes, rusted fuse boxes, tangled cables, old uniforms, medical records, missing-student notices, old PA speakers, clock frozen at 3:17, rain and thunder outside windows, a black silhouette at the end of the corridor, handprints on glass, drag marks on the floor — every square centimeter is horror-film micro detail, no clean perfunctory corner.' : '剥落的墙皮、发霉水渍、干涸血迹、涂鸦、倒地的课桌椅、损坏的储物柜、碎玻璃、散落的作业本、停电的应急灯、闪烁的日光灯管、不断滴水的水管、锈蚀的配电箱、缠绕的电缆、破旧校服、病历档案、失踪学生告示、老式广播喇叭、钟表停在 3:17、窗外暴雨雷电、走廊尽头的黑影、玻璃上的人手印、地板上的拖痕——每一平方厘米都是恐怖片级别微观细节，没有一处干净敷衍的角落。');

      // tier section
      var tierZh = {
        explode: '【堆料档位：超爆炸】细节爆炸、模型爆炸、贴图爆炸；主角 ≥ 1000 万–3000 万面，场景 ≥ 10 亿–50 亿面；Lumen + 硬件光追 + Nanite + 8K–16K PBR；零悬浮/零穿模/零漏光。',
        nuke: '【堆料档位：核爆】角色 ≥ 3000 万–5000 万面，小道具 ≥ 50 万–200 万面，建筑 ≥ 2000 万–5000 万面，场景 ≥ 50 亿面；Path Tracing、MegaLights、Nanite、8K–16K PBR、电影级调色全开。',
        bigbang: '【堆料档位：宇宙大爆炸 · Level 3】主角/怪物 ≥ 5000 万–1 亿面，小道具 ≥ 100 万–1000 万面，建筑 ≥ 1 亿面，场景总面数 ≥ 100 亿–500 亿面（Nanite 承载，LOD0）；Path Tracing 1024+ 采样、MegaLights 十万级光源、16K VSM、16-bit 置换+Nanite Tessellation；24-bit/96kHz 音源、7.1.4/Atmos、HRTF 双耳、光线追踪房间声学、18Hz 次声波、AI 语音/怪物咆哮、音画同步 ≤ 20ms；4K/8K 120fps、HDR10/ACES、拍照模式。',
        supernova: '【堆料档位：超新星 · Level 4 终极爆炸（电弧/闪电/等离子全开）】主角/怪物 ≥ 1 亿–3 亿三角面，单个小道具 ≥ 500 万–5000 万面，单个建筑/大型结构 ≥ 5 亿面，整场景总三角面 ≥ 1000 亿面（Nanite 虚拟几何体承载，最高画质全程 LOD0）；Path Tracing 每像素 4096+ 采样、MegaLights 百万级动态光源、16K–32K 阴影、32K PBR 贴图 + 16-bit 置换 + Nanite Tessellation + 视差 POM；高压电弧/闪电链/球状闪电/等离子体/空气电离/静电尘埃/短路爆闪/变压器爆炸放电/垂落电线电火花/电视雪花/EMP 电磁脉冲全开——蓝白色电弧强光照亮整条走廊，金属表面真实导电反光；声音 24-bit/96kHz 无损 + 7.1.4 Atmos 风格 + HRTF 双耳 + 光线追踪房间声学 + 18Hz 次声波 + 自适应恐怖配乐 + AI 语音/怪物咆哮/异常变调人声 + 音画同步 ≤ 10ms + 无爆音/削波/底噪；4K/8K 120fps 目标 + HDR10/ACES 电影调色 + 暗角/色散/胶片颗粒/镜头脏污/镜头眩光；所有可见物体独立手工精雕、零重复、零占位、随机截一帧都是恐怖电影海报。'
      };
      var tierEn = {
        explode: '[Stacking tier: Ultra-Explosive] Detail/material/model explosion; protagonist 10M–30M tris, scene 1B–5B tris; Lumen + hardware RT + Nanite + 8K–16K PBR; zero floating/clipping/light leaks.',
        nuke: '[Stacking tier: Nuke] Character 30M–50M tris, small props 500k–2M, buildings 20M–50M, scene 5B+ tris; Path Tracing, MegaLights, Nanite, 8K–16K PBR, cinematic grading all on.',
        bigbang: '[Stacking tier: Big Bang Lv3] Protagonist/monster 50M–100M tris, props 1M–10M, buildings 100M+, scene 10B–50B tris (Nanite, LOD0); Path tracing 1024+ spp, MegaLights 100k+ lights, 16K VSM, 16-bit displacement + Nanite tessellation; 24-bit/96kHz audio, 7.1.4/Atmos, HRTF binaural, ray-traced room acoustics, 18Hz infrasound, AI voice/monster growls, A/V sync ≤ 20ms; 4K/8K 120fps, HDR10/ACES, photo mode.',
        supernova: '[Stacking tier: Supernova · Level 4 ultimate explosion (arc/lightning/plasma maxed)] Protagonist/monster 100M–300M tris, small props 5M–50M, building 500M+, total scene 100B+ tris (Nanite, LOD0); Path tracing 4096+ spp, MegaLights 1M dynamic lights, 16K–32K shadows, 32K PBR + 16-bit displacement + Nanite tessellation + POM; high-voltage arcs, chain lightning, ball lightning, plasma, air ionization, static dust, short-circuit flashes, transformer explosion discharge, dangling live wires sparking, TV static, EMP pulse all on — blue-white arc light illuminates corridors, conductive metal reflections; 24-bit/96kHz lossless audio + 7.1.4 Atmos style + HRTF binaural + ray-traced room acoustics + 18Hz infrasound + adaptive horror score + AI voice/monster growls/pitch-shifted voices + A/V sync ≤ 10ms + no clipping/noise; 4K/8K 120fps target + HDR10/ACES + vignette/aberration/film grain/lens dirt/flare; every visible object independently hand-sculpted, zero repetition, zero placeholders, any frame is a horror film poster.'
      };
      L.push(''); L.push(en ? tierEn[s.tier] || tierEn.supernova : tierZh[s.tier] || tierZh.supernova);

      // models
      L.push('');
      L.push(en ? '◆ Models: supernova-level precision (no primitive geometry allowed)' : '◆ 模型：超新星级精度（禁止一切敷衍）');
      var poly = [];
      if (s.charFacesOn) poly.push(en ? 'Protagonist/monster triangles ≥ ' + fmtN(s.charFaces) + ', true 3D polyhedral high-poly (multi-angle facets/layered structure, no paper/billboard/stick figure), digital-human skin pores/vellus hair/SSS/Groom tens of thousands of strands/corneal iris/fabric/leather; MetaHuman rig + Control Rig + IK Rig + Motion Matching + Chaos Cloth/Flesh; every finger individually rigged.' : '主角/怪物模型 ≥ ' + fmtN(s.charFaces) + ' 三角面，必须是真正立体多面体高模（多角度切面/层叠结构，非纸片/布告板/球棍人）；数字人级皮肤毛孔汗毛、血管、疤痕、污垢、血渍、水渍、SSS、Groom 数万根实时发丝、睫毛眉毛、眼球角膜折射/虹膜/血丝、布料纤维、皮革纹理；MetaHuman 级绑定、Control Rig、IK Rig、Motion Matching、Chaos Cloth/Flesh；每根手指独立骨骼，第一人称手部特写经得起显微镜。');
      if (s.propFacesOn) poly.push(en ? 'Small props ≥ ' + fmtN(s.propFaces) + ' tris each.' : '单个小道具 ≥ ' + fmtN(s.propFaces) + ' 三角面。');
      if (s.buildingFacesOn) poly.push(en ? 'Each building/large structure ≥ ' + fmtN(s.buildingFaces) + ' tris.' : '单个建筑/大型结构 ≥ ' + fmtN(s.buildingFaces) + ' 三角面。');
      if (s.sceneFacesOn) poly.push(en ? 'Whole scene total ≥ ' + fmtN(s.sceneFaces) + ' tris (Nanite, LOD0, with stats screenshots).' : '整场景总三角面 ≥ ' + fmtN(s.sceneFaces) + ' 面（Nanite 虚拟几何体承载，最高画质全程 LOD0，附统计截图）。');
      poly.forEach(function (x) { L.push('- ' + x); });
      L.push(en ? '- Every visible object independently sculpted; no primitives/cubes/cylinders/whitebox/low-poly/billboards/placeholders/default assets; every screw, rivet, weld, hinge, lock, latch, pipe, valve, breaker, switch, grille, bracket, spring, cable, bolt is real geometry; 8K–32K PBR with normal/height/displacement/POM/curvature/cavity/AO/roughness/metalness/clearcoat/anisotropy/SSS/wetness/mold/blood; zero pink/checkerboard/missing textures, zero flat colors, zero stretched UVs, broken faces, inverted normals, NaN, non-uniform scale.' : '- 每个可见物体独立精雕高模，禁止基础几何体/方块/圆柱/白模/低模/布告板/占位物/默认资产；门铰链、门锁、插销、合页、螺丝、铆钉、焊点、管线、阀门、电闸、开关面板、灯管支架、桌椅螺丝、黑板槽、粉笔、讲台、储物柜锁孔、百叶、喇叭网罩、消火栓、灭火器保险销——每颗螺丝、每道划痕、每片锈斑都是真几何/高清贴花；8K–32K PBR，法线/高度/置换/POM/曲率/腔体/AO/粗糙度/金属度/清漆/各向异性/SSS/湿润/霉斑/血迹全通道；禁止粉红材质、棋盘格、缺贴图、纯色平涂、拉伸 UV、破面、反面、NaN、非均匀缩放。');
      L.push(en ? '- Massive variants: every desk/chair/locker/poster/notice/footprint differs; no two classrooms or corners look identical; no copy-paste repetition.' : '- 大量变体：教室桌椅朝向/损坏/涂鸦/刻痕各不相同，储物柜贴纸/凹痕/生锈不一，走廊海报/告示/脚印每处不同，没有两间一样的教室、没有两个一样的角落。');

      // lighting
      if (s.lighting.length) {
        L.push('');
        L.push(en ? '◆ Explosive lighting & rendering' : '◆ 核爆光影与渲染');
        L.push('- ' + join(s.lighting) + (en ? '.' : '。'));
        L.push(en ? 'Hardware ray tracing, Path Tracing, Lumen infinite-bounce GI, MegaLights, 16K–32K Virtual Shadow Maps, per-pixel soft shadows, contact shadows, RT shadows/reflections/refraction/translucency/AO; flashlight volumetric beams with floating dust, flickering/exploding fluorescent tubes, blood-red emergency lights, lightning lighting whole corridors, moonlight through windows, puddles mirror reflections, wet wall speculars, glass refraction, light through blinds, volumetric fog/clouds/god rays/caustics; dynamic exposure + cinematic HDR10/ACES grading + film grain + chromatic aberration + lens flare + vignette + anamorphic look + lens dirt + camera noise + depth of field + motion blur.' : '- 硬件光追 + Path Tracing 每像素 1024–4096+ 采样/路径追踪降噪收敛、Lumen 无限反弹全局光照、MegaLights 十万–百万级动态光源、Virtual Shadow Maps 16K–32K 阴影贴图、逐像素软阴影、接触阴影、Ray Traced 阴影/反射/折射/半透明/AO 全开。');
        L.push(en ? '- Horror lighting: flashlight volumetric beam (dust motes in the beam), flickering/exploding fluorescent tubes, blood-red emergency lights, unknown light at corridor end, moonlight + rain and thunder outside, lightning lighting the whole corridor, TV static cold light, candles/lighter warm light, blood-red exit signs, mirror puddle reflections, wet wall highlights, glass refraction, striped light through blinds, volumetric fog/clouds/god rays/caustics; dynamic exposure + filmic HDR10/ACES grading + film grain + chromatic aberration + lens flare + vignette + anamorphic style + lens dirt + camera noise + depth of field + motion blur; any frame can be a horror movie poster.' : '- 恐怖光照：手电筒体积光束（光柱里有漂浮尘埃）、闪烁/爆闪日光灯、应急灯血红、走廊尽头未知光源、窗外月光与暴雨雷电、闪电照亮整条走廊、电视雪花屏冷光、蜡烛/打火机暖光、血红色出口指示灯、积水镜面反射、潮湿墙面高光、玻璃折射、光透过百叶窗的条纹、体积雾/体积云/丁达尔光/焦散；动态曝光 + 电影级 HDR10/ACES 调色 + 胶片颗粒 + 色散 + 镜头眩光 + 暗角 + 变形宽银幕风格 + 镜头脏污 + 摄像机噪点 + 景深 + 运动模糊；随便一帧都可以当恐怖电影海报。');
        L.push(en ? '- Output target: 4K/8K, HDR, 120fps target; Path Tracing screenshot/photo mode.' : '- 输出支持 4K/8K、HDR、120fps 目标；提供 Path Tracing 截图模式与拍照模式。');
      }
      // vfx
      if (s.vfx.length) {
        L.push('');
        L.push(en ? '◆ Electric discharge & VFX explosion' : '◆ 放电与粒子爆炸 VFX');
        L.push('- ' + join(s.vfx) + (en ? '.' : '。'));
        L.push(en ? 'Every effect has real physics and volume: blue-white arcs illuminating corridors, conductive reflections on wet metal, lightning chain through dangling wires, transformer explosion flashes, static dust floating in beams, ghost particles/black mist tendrils creeping along walls; any frame is film concept-art.' : '每个特效都要有真实物理与体积感：蓝白色电弧照亮走廊、潮湿金属真实导电反光、闪电链沿垂落电线炸开、变压器爆炸爆闪、光柱里漂浮的静电尘埃、幽灵粒子/黑雾触手沿墙蔓延；任何一帧都是电影概念图。');
      }
      // audio
      if (s.audio.length) {
        L.push('');
        L.push(en ? '◆ Audio quality & audio models: audiophile / cinema grade' : '◆ 音质与音频模型：发烧级 / 影院级');
        L.push('- ' + join(s.audio) + (en ? '.' : '。'));
        L.push(en ? 'Audio specs: 24-bit/96kHz lossless source, no clipping, no pops, no noise floor, A/V sync ≤ 10–20ms, 7.1.4 channel support, Dolby Atmos / DTS:X style spatial audio, headphone binaural HRTF rendering, accurate 3D localization (can tell footstep direction with eyes closed); ray-traced room acoustics / convolution reverb, reflection/diffraction/occlusion, material footsteps (wood/water/tile/carpet/glass shards), Doppler, dynamic reverb zones (corridor/classroom/basement/rooftop/gym); MetaSounds procedural SFX + Quartz beat sync + adaptive horror score; heartbeat/breath tied to fear, 18Hz infrasound pressure, upstairs marbles, desk scrape, doors closing by themselves, phone ringing, PA static, whispers, screams, detuned music box, single piano notes; AI voice/monster growls/pitch-shifted voice; per-bus volume settings (master/music/SFX/ambience/voice/UI); headphone localization acceptance.' : '音频规格：24-bit/96kHz PCM 无损级音源、无爆音、无削波、无底噪、音画同步 ≤ 10–20ms、支持 7.1.4 声道、Dolby Atmos / DTS:X 风格空间音频、耳机双耳 HRTF 渲染、3D 空间声像定位准确（闭眼能听出脚步方向）；光线追踪房间声学/卷积混响、声音反射/衍射/遮挡、材质脚步（木地板/积水/瓷砖/地毯/玻璃渣）、多普勒、动态混响区（走廊/教室/地下室/天台/体育馆）、墙后闷响；MetaSounds 程序化合成音效 + Quartz 节拍同步 + 自适应动态恐怖配乐（安全区低沉氛围→追逐战打击乐爆发→逃亡高潮）；心跳/呼吸/低频次声波 18Hz 压迫感、楼上弹珠声、课桌摩擦、门自己关上、电话铃、广播电流杂音、低语、尖叫、八音盒走调、钢琴单音；AI 语音/怪物咆哮/异常变调人声；支持音量分类设置（主音量/音乐/音效/环境/语音/UI）与静音；耳机声像定位验收。');
      }
      // fit + audit
      if (s.mqFit || s.mqAudit) {
        L.push('');
        L.push(en ? '◆ Zero floating · zero clipping · zero light leaks · automated audit' : '◆ 零悬浮 · 零穿模 · 零漏光 · 全场景自动审计');
        if (s.mqFit) L.push(en ? '- Hard ground/wall fit: every object bottom rests on support, downward raycast gap ≤ ' + s.mqGapMM + 'mm; real mounts: projector hangers, fluorescent tube suspension rods, ceiling fan bases, PA speaker steel frames, locker expansion bolts, AC outdoor unit brackets, fuse box pipe clamps, curtain rails, blackboard frames, clock hooks; clipping = 0 via convex-hull/AABB checks + colliders matching silhouette; wall embedding ≤ ' + s.mqEmbedCM + 'cm; doors open without clipping frames, desk drawers open without clipping; walls/floors thick, door/window frames, sills, skirting, corner trims, complete ceilings, no hollow backs, no light leaks/holes/void beyond map; gravity test passed; 1:1 scale (door 2.1m, desk 75cm, step 15cm, handrail 1m, locker 1.8m, 1.7m human reference).' : '- 贴地/贴墙硬约束：所有物体底面精确落座支撑面，向下射线检测间隙 ≤ ' + s.mqGapMM + 'mm；墙挂/吊挂物真实固定件：投影仪吊架、日光灯吊杆、吊扇底座、广播喇叭钢架、储物柜膨胀螺栓、空调外机三角架、电箱管线卡箍、窗帘轨道、黑板框、时钟挂钩；穿模检测 = 0（凸包/包围盒相交检测 + 碰撞体匹配外形，嵌入深度 ≤ ' + s.mqEmbedCM + 'cm）；门能正常开合不穿门框，课桌抽屉可开不穿桌板；墙厚、楼板厚、门框、窗框、窗台、踢脚线、阴阳角收边、天花板完整、背面不镂空、接缝不漏光、无空洞、无地图外虚空、窗外有远景校园/暴雨天空；物理模拟重力测试全部落地不穿、堆叠不塌；比例 1:1（门 2.1m、课桌 75cm、台阶 15cm、扶手 1m、储物柜 1.8m，以 1.7m 人物为尺）。');
        if (s.mqAudit) L.push(en ? '- Before delivery run a full-scene automated audit and output a report with all zeros: floating = 0 | not on ground/wall = 0 | clipping = 0 | missing/pink material = 0 | broken/inverted/NaN faces = 0 | light leak/holes = 0 | non-uniform scale = 0 | placeholders/primitives = 0; auto-fix loop until all zeros. Attach 360° surround screenshots (classroom/corridor/restroom/library/basement/rooftop/contact close-ups) + horror-atmosphere poster-grade screenshots + clay/wireframe overlay + polycount stats + audio spectrum/loudness/latency test screenshots + audit report text; missing evidence = not done.' : '- 交付前运行全场景自动审计：悬浮 = 0 ｜ 未贴墙/未落地 = 0 ｜ 穿模 = 0 ｜ 缺材质/粉红材质 = 0 ｜ 破面/反面/NaN = 0 ｜ 漏光/空洞 = 0 ｜ 非均匀缩放 = 0 ｜ 占位/基础几何体 = 0；不达标自动修复循环到全 0；附 360° 环绕截图（教室/走廊/厕所/图书馆/地下室/天台/物体接触特写）+ 恐怖氛围海报级截图 + 白模/线框叠加截图 + 面数统计截图 + 音频频谱/响度/延迟测试截图 + 全场景审计报告文本；缺证据算未完成。');
      }
      if (s.detail && s.detail.trim()) {
        L.push('');
        L.push(en ? '【Extra story / detail requirements】' : '【补充剧情/细节要求】');
        L.push(s.detail.trim());
      }
      L.push('');
      L.push(en ? '【Delivery】Single chapter fully playable from start to escape ending; main menu, pause/settings, borderless fullscreen, save/checkpoint, desktop & Start Menu shortcuts, packaged Windows exe (Shipping).' : '【交付】单章完整流程可从开头玩到逃亡结局；主菜单、暂停/设置菜单、无边框全屏、存档/检查点、桌面与开始菜单快捷方式、打包 Windows exe（Shipping 版）。');
      return L.join('\n');
    }
  };

  var C = window.PM_CATEGORIES || (window.PM_CATEGORIES = []);
  C.push(H);
  (H.fields || []).forEach(function (f) {
    (f.options || []).forEach(function (o) {
      window.PM_ZH = window.PM_ZH || {}; window.PM_EN = window.PM_EN || {};
      window.PM_ZH[o[0]] = o[1];
      window.PM_EN[o[0]] = o[2] || o[1];
    });
  });
})();
