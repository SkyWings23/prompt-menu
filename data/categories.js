window.PM_CATEGORIES = [
  // ===================== 1. GAME =====================
  {
    id: 'game', icon: '🎮', name: { zh: '游戏', en: 'Games' },
    tagline: { zh: '第一人称跑酷、射击、开放世界……引擎与画面技术点到满，3A 级堆料专用。', en: 'FPS parkour, shooters, open worlds — pick engine and max out every graphics tech.' },
    defaults: {
      engine: 'local', engineCustom: '', localReadonly: true, engineLatest: true,
      genres: ['第一人称跑酷'], mechanics: [], gameplayDetail: '',
      styles: ['3A 写实', '超写实照片级', '电影级 CG'], techAll: true, tech: [],
      extraVisual: '', charFacesOn: true, charFaces: 10000000, sceneFacesOn: true, sceneFaces: 1000000000,
      poly: [], delivery: [], extraDelivery: '', stack: true
    },
    fields: [
      { id: 'engine', type: 'radio', title: { zh: '引擎与获取方式', en: 'Engine' }, hint: { zh: '「本机查找」会告诉 AI 先在你电脑里找已装引擎，且只读、不碰任何东西。', en: 'Local lookup tells the AI to detect installed engines read-only.' }, options: [
        ['local', '本机查找', 'Find locally', '本机查找（只读）', 'Find installed engine locally (read-only)'],
        ['download', '网上下载', 'Download online', '从官方渠道下载并安装引擎', 'Download and install from official source'],
        ['ue58', 'Unreal Engine 5.8', 'Unreal Engine 5.8', 'Unreal Engine 5.8（F:\\UE_5.8）', 'Unreal Engine 5.8 (F:\\UE_5.8)'],
        ['unity', 'Unity 6', 'Unity 6', 'Unity 6', 'Unity 6'],
        ['godot', 'Godot 4.x', 'Godot 4.x', 'Godot 4.x', 'Godot 4.x'],
        ['custom', '自定义引擎/路径', 'Custom engine/path', '自定义引擎', 'Custom engine']
      ]},
      { id: 'engineCustom', type: 'text', title: { zh: '自定义引擎 / 版本 / 路径', en: 'Custom engine / version / path' }, placeholder: { zh: '例如：Unreal Engine 5.8（F:\\UE_5.8）', en: 'e.g. Unreal Engine 5.8 (F:\\UE_5.8)' }, when: (s) => s.engine === 'custom' },
      { id: 'localReadonly', type: 'toggle', title: { zh: '本机查找只读：只查引擎 / 只输出提示词，不碰任何东西', en: 'Local lookup read-only: only detect engine / output prompt text, touch nothing' }, hint: { zh: '不修改、创建、删除任何文件或设置，不运行程序。', en: 'Do not modify/create/delete files or settings, do not run anything.' }, when: (s) => s.engine === 'local' },
      { id: 'engineLatest', type: 'toggle', title: { zh: '用该引擎最新稳定版', en: 'Use the latest stable version' }, hint: { zh: '未指定版本时自动选当前最新正式版并说明实际版本号。', en: 'When no version is specified, use the latest stable release and state it.' }, when: (s) => s.engine !== 'ue58' },
      { id: 'genres', type: 'chips', title: { zh: '玩法品类', en: 'Genres' }, options: [
        ['第一人称跑酷', '第一人称跑酷', 'First-person parkour'], ['第一人称射击', '第一人称射击', 'First-person shooter'], ['开放世界', '开放世界', 'Open world'],
        ['恐怖生存', '恐怖生存', 'Horror survival'], ['解谜冒险', '解谜冒险', 'Puzzle adventure'], ['角色扮演', '角色扮演', 'RPG'], ['动作冒险', '动作冒险', 'Action adventure'],
        ['竞速', '竞速', 'Racing'], ['平台跳跃', '平台跳跃', 'Platformer'], ['沙盒建造', '沙盒建造', 'Sandbox building']
      ]},
      { id: 'gameplayDetail', type: 'textarea', title: { zh: '详细玩法（自由填写，原样拼进提示词）', en: 'Detailed gameplay (free text)' }, placeholder: { zh: '例如：蹬墙跑、蹬墙跳、滑铲、二段跳、翻越、滑索、落地翻滚、计时挑战、检查点……', en: 'e.g. wallrun, wall jump, slide, double jump, vault, zipline, roll, time trials, checkpoints...' } },
      { id: 'mechanics', type: 'chips', title: { zh: '快捷机制', en: 'Core mechanics' }, options: [
        ['蹬墙跑', '蹬墙跑', 'Wall run'], ['蹬墙跳', '蹬墙跳', 'Wall jump'], ['滑铲', '滑铲', 'Slide'], ['二段跳', '二段跳', 'Double jump'], ['空中冲刺', '空中冲刺', 'Air dash'],
        ['翻越/攀爬', '翻越/攀爬', 'Vault / climb'], ['边缘扒抓', '边缘扒抓', 'Ledge grab'], ['滑索', '滑索', 'Zipline'], ['摆荡/秋千', '摆荡/秋千', 'Swing'], ['落地翻滚', '落地翻滚', 'Landing roll'],
        ['动量系统', '动量系统', 'Momentum system'], ['钩爪', '钩爪', 'Grapple hook'], ['墙面横移', '墙面横移', 'Wall traverse'], ['蹲伏穿行', '蹲伏穿行', 'Crouch crawl'],
        ['计时挑战', '计时挑战', 'Time trial'], ['检查点重生', '检查点重生', 'Checkpoint respawn'], ['最佳成绩记录', '最佳成绩记录', 'Best time record'], ['多路线/捷径', '多路线/捷径', 'Multiple routes / shortcuts'],
        ['动态追逐', '动态追逐', 'Dynamic chase'], ['第一人称全手臂', '第一人称全手臂', 'Full first-person arms']
      ]},
      { id: 'styles', type: 'chips', title: { zh: '画面风格', en: 'Visual style' }, options: [
        ['3A 写实', '3A 写实', 'AAA realistic'], ['超写实照片级', '超写实照片级', 'Photorealistic'], ['电影级 CG', '电影级 CG', 'Cinematic CG'], ['赛博朋克', '赛博朋克', 'Cyberpunk'],
        ['暗黑废墟', '暗黑废墟', 'Dark ruins'], ['现代都市', '现代都市', 'Modern city'], ['末日废土', '末日废土', 'Post-apocalyptic'], ['国风/东方', '国风/东方', 'Oriental'],
        ['奇幻史诗', '奇幻史诗', 'Epic fantasy'], ['二次元卡通', '二次元卡通', 'Anime toon'], ['卡通渲染', '卡通渲染', 'Cel shaded'], ['像素风', '像素风', 'Pixel art'], ['低多边形风格', '低多边形风格', 'Low-poly style']
      ]},
      { id: 'techAll', type: 'toggle', title: { zh: '全部拉满 · 终极画质（全部技术强制开启，禁止自动降档）', en: 'Everything maxed — Ultimate quality (all tech forced on, no auto downgrade)' }, hint: { zh: '勾上后下面所有技术默认全选（仍可单独取消）。', en: 'Selects every tech below; you can still uncheck individual ones.' } },
      { id: 'tech', type: 'chips', title: { zh: '画面技术（疯狂堆料）', en: 'Graphics tech (stack everything)' }, options: [
        ['Lumen 全局光照', 'Lumen 全局光照', 'Lumen GI'], ['Lumen 反射', 'Lumen 反射', 'Lumen reflections'], ['硬件光追', '硬件光追', 'Hardware ray tracing'], ['Path Tracing 路径追踪', 'Path Tracing 路径追踪', 'Path tracing'],
        ['Ray Traced 阴影/反射/折射/AO', 'Ray Traced 阴影/反射/折射/AO', 'RT shadows/reflections/refraction/AO'], ['Virtual Shadow Maps', 'Virtual Shadow Maps', 'Virtual Shadow Maps'], ['Nanite 虚拟几何体', 'Nanite 虚拟几何体', 'Nanite virtual geometry'],
        ['Nanite Foliage', 'Nanite Foliage', 'Nanite foliage'], ['Nanite Skinned Mesh', 'Nanite Skinned Mesh', 'Nanite skinned mesh'], ['Nanite Tessellation/Displacement', 'Nanite Tessellation/Displacement', 'Nanite tessellation/displacement'],
        ['Substrate 材质', 'Substrate 材质', 'Substrate materials'], ['MegaLights', 'MegaLights', 'MegaLights'], ['Ray Traced Translucency', 'Ray Traced Translucency', 'Ray-traced translucency'],
        ['体积光', '体积光', 'Volumetric light'], ['体积雾', '体积雾', 'Volumetric fog'], ['体积云', '体积云', 'Volumetric clouds'], ['SkyAtmosphere 天空大气', 'SkyAtmosphere 天空大气', 'SkyAtmosphere'], ['HDRI 环境', 'HDRI 环境', 'HDRI'],
        ['实时昼夜循环', '实时昼夜循环', 'Real-time day/night cycle'], ['动态天气（暴雨/暴雪/雷暴）', '动态天气（暴雨/暴雪/雷暴）', 'Dynamic weather (rain/snow/storm)'], ['积水/水洼/雨滴涟漪', '积水/水洼/雨滴涟漪', 'Puddles / rain ripples'], ['水面/海浪/瀑布/焦散', '水面/海浪/瀑布/焦散', 'Water / waves / waterfalls / caustics'], ['风场/植被摇摆/落叶', '风场/植被摇摆/落叶', 'Wind / swaying foliage / falling leaves'],
        ['8K PBR 材质', '8K PBR 材质', '8K PBR materials'], ['真实法线贴图', '真实法线贴图', 'True normal maps'], ['视差遮蔽映射 POM / 视差细节', '视差遮蔽映射 POM / 视差细节', 'Parallax occlusion mapping / parallax detail'], ['微表面细节/曲率/腔体', '微表面细节/曲率/腔体', 'Micro-surface / curvature / cavity'],
        ['次表面散射 SSS', '次表面散射 SSS', 'Subsurface scattering'], ['清漆层/各向异性/透光', '清漆层/各向异性/透光', 'Clearcoat / anisotropy / translucency'], ['贴花铺满/磨损做旧/污渍锈蚀', '贴花铺满/磨损做旧/污渍锈蚀', 'Decals / wear / grime / rust'],
        ['DLSS 超分 + 光线重建 + 帧生成 + Reflex', 'DLSS 超分 + 光线重建 + 帧生成 + Reflex', 'DLSS + Ray Reconstruction + Frame Gen + Reflex'], ['TSR', 'TSR', 'TSR'], ['FSR / XeSS', 'FSR / XeSS', 'FSR / XeSS'],
        ['HDR / 电影级调色 / ACES', 'HDR / 电影级调色 / ACES', 'HDR / cinematic grading / ACES'], ['胶片颗粒/色散/镜头眩光', '胶片颗粒/色散/镜头眩光', 'Film grain / chromatic aberration / lens flare'], ['景深/运动模糊/动态曝光', '景深/运动模糊/动态曝光', 'Depth of field / motion blur / auto exposure'],
        ['Niagara 粒子/流体/火焰/烟雾/火花', 'Niagara 粒子/流体/火焰/烟雾/火花', 'Niagara particles / fluids / fire / smoke / sparks'], ['Chaos 物理/破坏/布料', 'Chaos 物理/破坏/布料', 'Chaos physics / destruction / cloth'], ['MetaSounds/Quartz/3D 空间音频', 'MetaSounds/Quartz/3D 空间音频', 'MetaSounds / Quartz / 3D spatial audio']
      ]},
      { id: 'extraVisual', type: 'textarea', title: { zh: '额外画面/场景要求（自由填写）', en: 'Extra visual / scene requirements' }, placeholder: { zh: '例如：暴雨夜赛博朋克旧城区，积水倒映霓虹，远景城市天际线……', en: 'e.g. Rainy cyberpunk district at night, puddles reflecting neon, skyline in the distance...' } },
      { id: 'charFacesOn', type: 'toggle', title: { zh: '人物面数硬指标', en: 'Character polycount requirement' }, hint: { zh: '主角模型三角面下限，Nanite Skinned Mesh，全程 LOD0。', en: 'Minimum triangles for the protagonist, Nanite skinned mesh, LOD0.' } },
      { id: 'charFaces', type: 'number', title: { zh: '主角模型三角面 ≥', en: 'Protagonist triangles ≥' }, default: 10000000, when: (s) => s.charFacesOn },
      { id: 'sceneFacesOn', type: 'toggle', title: { zh: '场景面数硬指标', en: 'Scene polycount requirement' }, hint: { zh: '整个关卡场景三角面总数下限，Nanite 承载，强制 LOD0。', en: 'Minimum total level triangles, Nanite, forced LOD0.' } },
      { id: 'sceneFaces', type: 'number', title: { zh: '场景总三角面 ≥', en: 'Scene total triangles ≥' }, default: 1000000000, when: (s) => s.sceneFacesOn },
      { id: 'poly', type: 'chips', title: { zh: '模型硬性要求', en: 'Model hard requirements' }, options: [
        ['人物必须是真正立体多面体高模（多角度切面/层叠结构，非纸片/布告板/球棍人）', '人物必须是真正立体多面体高模（多角度切面/层叠结构，非纸片/布告板/球棍人）', 'Character must be a true 3D polyhedral high-poly model (multi-angle facets/layered structure, no paper cutouts/billboards/stick figures)'],
        ['严禁粗糙几何体/方块/圆柱/低模代替任何可见物', '严禁粗糙几何体/方块/圆柱/低模代替任何可见物', 'No crude geometry, cubes, cylinders or low-poly substitutes for any visible object'],
        ['最高画质全程 LOD0，禁止自动降 LOD/降 Nanite 精度', '最高画质全程 LOD0，禁止自动降 LOD/降 Nanite 精度', 'LOD0 at all times in max quality; never auto-drop LOD or Nanite precision'],
        ['数字人级细节：毛孔汗毛/SSS/Groom 发丝/眼球角膜虹膜/布料纤维', '数字人级细节：毛孔汗毛/SSS/Groom 发丝/眼球角膜虹膜/布料纤维', 'Digital-human detail: pores, vellus hair, SSS, Groom strands, corneal/iris eyes, fabric fibers'],
        ['MetaHuman 级绑定 / Control Rig / IK Rig / Motion Matching / Chaos Cloth', 'MetaHuman 级绑定 / Control Rig / IK Rig / Motion Matching / Chaos Cloth', 'MetaHuman-grade rig / Control Rig / IK Rig / Motion Matching / Chaos Cloth'],
        ['场景每平方米微观细节，资产密度爆表，镜头随便拉近都经得起放大', '场景每平方米微观细节，资产密度爆表，镜头随便拉近都经得起放大', 'Micro detail per square meter, extreme asset density, holds up at any zoom'],
        ['提供面数实测截图与验收证据', '提供面数实测截图与验收证据', 'Provide measured polycount screenshots and verification evidence']
      ]},
      { id: 'delivery', type: 'chips', title: { zh: '主菜单 / 窗口 / 设置 / 快捷方式', en: 'Menus / window / settings / shortcuts' }, options: [
        ['完整主菜单（实时 3D 动态背景）', '完整主菜单（实时 3D 动态背景）', 'Complete main menu (real-time 3D background)'], ['暂停/结算/加载/存档流程', '暂停/结算/加载/存档流程', 'Pause/results/loading/save flow'],
        ['完整设置菜单（画面/音频/控制/辅助）', '完整设置菜单（画面/音频/控制/辅助）', 'Full settings menu (video/audio/controls/accessibility)'], ['设置持久化保存', '设置持久化保存', 'Persistent settings'],
        ['无边框全屏（Borderless）', '无边框全屏（Borderless）', 'Borderless fullscreen'], ['独占全屏 / 窗口化切换', '独占全屏 / 窗口化切换', 'Exclusive fullscreen / windowed toggle'], ['F11 / Alt+Enter 切换窗口模式', 'F11 / Alt+Enter 切换窗口模式', 'F11 / Alt+Enter window mode toggle'],
        ['桌面快捷方式', '桌面快捷方式', 'Desktop shortcut'], ['开始菜单快捷方式', '开始菜单快捷方式', 'Start Menu shortcut'], ['专属 .ico 图标', '专属 .ico 图标', 'Custom .ico icon'],
        ['打包 Windows exe（Shipping 版）', '打包 Windows exe（Shipping 版）', 'Package Windows exe (Shipping)'], ['一键创建快捷方式脚本', '一键创建快捷方式脚本', 'One-click shortcut script'], ['卸载脚本 / 安装包', '卸载脚本 / 安装包', 'Uninstall script / installer'], ['验收截图与交付清单', '验收截图与交付清单', 'Acceptance screenshots & delivery checklist']
      ]},
      { id: 'extraDelivery', type: 'textarea', title: { zh: '额外菜单/交付要求（自由填写）', en: 'Extra menu / delivery requirements' }, placeholder: { zh: '例如：主菜单支持手柄，无边框全屏 F11 切换……', en: 'e.g. gamepad navigation in main menu...' } },
      { id: 'stack', type: 'toggle', title: { zh: '疯狂堆料条款（3A / 次世代 / 电影级，一切技术全部用满）', en: 'Crazy stacking clause (AAA / next-gen / cinematic, everything maxed)' }, hint: { zh: '把所有渲染、光影、材质、粒子、音频技术一个不落全开。', en: 'Force every rendering, lighting, material, VFX and audio tech on.' } }
    ],
    build: function (s, lang) {
      const en = lang === 'en'; const L = [];
      const gen = (a) => a.map(x => en ? (window.PM_EN[x] || x) : x);
      const val = (opts, id) => { const o = opts.find(x => x[0] === id); return o ? (en ? (o[2] || o[1]) : o[1]) : id; };
      const engineClause = {
        local: en ? '【Engine: local lookup】First search this computer (all drives and common install paths such as F:\\UE_5.8, Epic Games, Unity, Godot) for installed game engines and versions, then pick the best one.'
          : '【引擎：本机查找】请先在本机各盘符及常见安装路径（例如 F:\\UE_5.8、Epic Games、Unity、Godot 等）查找已安装的游戏引擎及版本，选择最合适的引擎来制作。',
        download: en ? '【Engine: download online】Download and install the most suitable official game engine (latest stable release) and use it.' : '【引擎：网上下载】请从官方渠道下载并安装最合适的游戏引擎（最新稳定版），用它来制作，并说明实际使用的引擎与版本号。',
        ue58: en ? '【Engine】Use Unreal Engine 5.8 at F:\\UE_5.8 on this machine.' : '【引擎】使用本机 F:\\UE_5.8 的 Unreal Engine 5.8 制作。',
        unity: en ? '【Engine】Use Unity 6.' : '【引擎】使用 Unity 6 制作。',
        godot: en ? '【Engine】Use Godot 4.x.' : '【引擎】使用 Godot 4.x 制作。',
        custom: (en ? '【Engine】Use ' : '【引擎】使用 ') + (s.engineCustom || (en ? 'custom engine' : '自定义引擎')) + (en ? '.' : ' 制作。')
      }[s.engine] || '';
      L.push(engineClause);
      if (s.engine === 'local' && s.localReadonly) L.push(en ? 'Engine lookup is read-only: you only output the final production prompt; do not modify, create, delete or move any file or system setting, and do not run any program.' : '查找引擎时只读：你只输出最终制作提示词，不要修改、创建、删除、移动任何文件或系统设置，不要运行任何程序。');
      if (s.engine !== 'local' && s.engine !== 'download' && s.engine !== 'ue58' && s.engineLatest) L.push(en ? 'Use the latest stable version of that engine.' : '使用该引擎当前最新稳定版。');
      const engLabel = { local: en ? 'the locally installed engine' : '本机已安装的引擎', download: en ? 'an engine downloaded from official sources' : '官方渠道下载的引擎',
        ue58: en ? 'Unreal Engine 5.8' : 'Unreal Engine 5.8', unity: 'Unity 6', godot: 'Godot 4.x', custom: s.engineCustom || (en ? 'custom engine' : '自定义引擎') }[s.engine];
      L.push((en ? '【Task】Build a ' : '【任务】用 ') + engLabel + (en ? ' ' : ' 制作一款 ') + (s.genres.length ? gen(s.genres).join(' / ') : (en ? 'game' : '游戏')) + (en ? ' game.' : ' 游戏。'));
      if (s.gameplayDetail || s.mechanics.length) {
        L.push(''); L.push(en ? '【Gameplay & mechanics】' : '【玩法与机制】');
        if (s.gameplayDetail.trim()) L.push(s.gameplayDetail.trim());
        if (s.mechanics.length) L.push((en ? 'Must include these core mechanics: ' : '必须包含以下核心机制：') + gen(s.mechanics).join(en ? ', ' : '、') + (en ? '.' : '。'));
      }
      L.push(''); L.push(en ? '【Visual & scene spec: maxed out, no ceiling】' : '【画面规格与场景规格：最高，最高，无上限拉满】');
      if (s.styles.length) L.push((en ? 'Visual style: ' : '画面风格：') + gen(s.styles).join(' / ') + (en ? '.' : '。'));
      if (s.techAll) L.push(en ? 'Turn on, stack, and max out every latest rendering feature, plugin and strongest technique supported by the engine:' : '所选引擎支持的全部最新渲染特性、全部插件、全部最强技术一个不落地打开、叠满、用满、堆到极限：');
      if (s.tech.length) L.push((s.techAll ? '' : (en ? 'Required graphics tech: ' : '必须包含以下画面技术：')) + gen(s.tech).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.stack) L.push(en ? 'AAA, next-gen, cinematic, hyper-realistic, photorealistic, film-grade, 8K, HDR quality; every graphics feature forced on, no auto downgrade, no crude geometry/cubes/low-poly/placeholders; extreme micro-detail per square meter that holds up at any zoom; must include an Ultimate / Cinematic quality preset.' : '3A 级、次世代、电影级、超写实、照片级真实（photorealistic / hyper-realistic / cinematic CG / film-grade / 8K / HDR / 影视级质感 / 壁纸级 / 概念图级 / 实景拍摄般）；所有画面技术全部强制全开，禁止自动降档、禁止为了帧率偷偷删细节、禁止任何粗糙几何体、纯色方块、低模或占位物；每平方米极致微观细节，镜头随便拉近都经得起放大；终极画质 / 影视级 / 电影模式预设必须存在。');
      if (s.extraVisual.trim()) L.push(s.extraVisual.trim());
      const poly = [];
      const fmtN = (n) => en ? Number(n).toLocaleString('en-US') : (n >= 100000000 ? (n / 100000000) + ' 亿' : n >= 10000 ? (n / 10000) + ' 万' : String(n));
      if (s.charFacesOn) poly.push(en ? 'Protagonist triangles ≥ ' + fmtN(s.charFaces) + ', Nanite skinned mesh, LOD0, with measured numbers and screenshots.' : '主角模型三角面 ≥ ' + fmtN(s.charFaces) + '（' + Number(s.charFaces).toLocaleString('en-US') + ' 面），Nanite Skinned Mesh 全程 LOD0，给实测数字+截图。');
      if (s.sceneFacesOn) poly.push(en ? 'Total level triangles ≥ ' + fmtN(s.sceneFaces) + ', carried by Nanite, with statistics screenshots; force LOD0, never drop LOD or Nanite precision.' : '整个关卡场景三角面总数 ≥ ' + fmtN(s.sceneFaces) + '（' + Number(s.sceneFaces).toLocaleString('en-US') + ' 面），Nanite 虚拟几何体承载，提供统计截图；最高画质预设强制 LOD0，永不自动降 LOD、不降 Nanite 精度。');
      if (s.poly.length) poly.push((en ? 'Hard requirements: ' : '硬性要求：') + gen(s.poly).join(en ? '; ' : '；') + (en ? '.' : '。'));
      if (poly.length) { L.push(''); L.push(en ? '【Polycount hard requirements】' : '【面数硬指标：少一个三角面都不行】'); poly.forEach(x => L.push('- ' + x)); }
      if (s.delivery.length || s.extraDelivery.trim()) {
        L.push(''); L.push(en ? '【Main menu / window / settings / shortcuts & delivery】' : '【主菜单 / 窗口 / 设置 / 快捷方式与交付】');
        if (s.delivery.length) L.push('- ' + (en ? 'Must implement all of: ' : '必须包含并真正实现以下交付项：') + gen(s.delivery).join(en ? ', ' : '、') + (en ? '.' : '。'));
        if (s.extraDelivery.trim()) L.push('- ' + s.extraDelivery.trim());
      }
      return L.join('\n');
    }
  },

  // ===================== 2. OFFICE / PPT =====================
  {
    id: 'office', icon: '📊', name: { zh: '办公 / PPT', en: 'Office / PPT' },
    tagline: { zh: 'PPT、汇报、路演、报告、文档：点用途、页数、风格、结构与交付格式。', en: 'Create PPTs, reports, decks: pick purpose, length, style, structure and output format.' },
    defaults: { purpose: 'work', pages: 12, styles: ['极简商务'], sections: ['封面', '目录', '章节过渡页', '要点页', '数据图表页', '总结/Q&A'], features: ['演讲者备注', '可编辑 .pptx'], tools: ['直接生成本地 .pptx（python-pptx）'], topic: '' },
    fields: [
      { id: 'purpose', type: 'radio', title: { zh: '用途', en: 'Purpose' }, options: [
        ['work', '工作汇报', 'Work report'], ['pitch', '融资路演', 'Investor pitch'], ['training', '培训课件', 'Training deck'],
        ['thesis', '毕业答辩', 'Thesis defense'], ['launch', '产品发布', 'Product launch'], ['sales', '销售方案', 'Sales proposal']
      ]},
      { id: 'pages', type: 'number', title: { zh: '页数', en: 'Slide count' }, default: 12 },
      { id: 'styles', type: 'chips', title: { zh: '风格', en: 'Style' }, options: [
        ['极简商务', '极简商务', 'Minimal business'], ['科技蓝', '科技蓝', 'Tech blue'], ['莫兰迪', '莫兰迪', 'Morandi'], ['扁平插画', '扁平插画', 'Flat illustration'],
        ['暗黑高端', '暗黑高端', 'Dark premium'], ['国风', '国风', 'Chinese style'], ['3A级视觉', '3A级视觉', 'Cinematic 3A visuals']
      ]},
      { id: 'sections', type: 'chips', title: { zh: '页面结构', en: 'Structure' }, options: [
        ['封面', '封面', 'Cover'], ['目录', '目录', 'Agenda'], ['章节过渡页', '章节过渡页', 'Section dividers'], ['要点页', '要点页', 'Key points'],
        ['数据图表页', '数据图表页', 'Charts & data'], ['对比页', '对比页', 'Comparison'], ['时间线/流程页', '时间线/流程页', 'Timeline / process'], ['案例/团队介绍', '案例/团队介绍', 'Case studies / team'], ['总结/Q&A', '总结/Q&A', 'Summary / Q&A']
      ]},
      { id: 'features', type: 'chips', title: { zh: '功能要求', en: 'Features' }, options: [
        ['演讲者备注', '演讲者备注', 'Speaker notes'], ['自动生成图表', '自动生成图表', 'Auto charts'], ['数据可视化', '数据可视化', 'Data visualization'], ['图标库', '图标库', 'Icon library'],
        ['高质量配图', '高质量配图', 'High-quality images'], ['动画过渡', '动画过渡', 'Transitions & animation'], ['可编辑 .pptx', '可编辑 .pptx', 'Editable .pptx'],
        ['HTML 网页版', 'HTML 网页版', 'HTML web version'], ['导出 PDF', '导出 PDF', 'Export PDF'], ['Markdown 大纲', 'Markdown 大纲', 'Markdown outline'], ['中英双语', '中英双语', 'Bilingual']
      ]},
      { id: 'tools', type: 'chips', title: { zh: '交付方式', en: 'Delivery' }, options: [
        ['直接生成本地 .pptx（python-pptx）', '直接生成本地 .pptx（python-pptx）', 'Generate local .pptx (python-pptx)'], ['输出 HTML 演示页', '输出 HTML 演示页', 'Output HTML slide deck'],
        ['输出 Markdown 大纲', '输出 Markdown 大纲', 'Output Markdown outline'], ['交给 AI 生成', '交给 AI 生成', 'Let AI generate (Gamma/Canva etc.)']
      ]},
      { id: 'topic', type: 'textarea', title: { zh: '主题与内容（自由填写）', en: 'Topic & content' }, placeholder: { zh: '例如：公司 2026 年度总结，营收增长 35%，新产品线 A/B 发布，明年 3 个目标……', en: 'e.g. 2026 annual review: revenue +35%, new product lines A/B, three goals for next year...' } }
    ],
    build: function (s, lang) {
      const en = lang === 'en'; const g = (a) => a.map(x => en ? (window.PM_EN[x] || x) : x); const v = (id) => { const o = OFFICE_OPTS.find(x => x[0] === id); return o ? (en ? (o[2] || o[1]) : o[1]) : id; };
      const L = [];
      L.push(en ? '【Task】Create a ' + v(s.purpose) + ' presentation (PPT).' : '【任务】制作一份「' + v(s.purpose) + '」演示文稿（PPT）。');
      if (s.topic.trim()) L.push((en ? 'Topic & content: ' : '主题与内容：') + s.topic.trim());
      L.push((en ? 'Length: about ' : '页数：约 ') + s.pages + (en ? ' slides.' : ' 页。'));
      if (s.styles.length) L.push((en ? 'Style: ' : '风格：') + g(s.styles).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.sections.length) L.push((en ? 'Structure must include: ' : '页面结构包含：') + g(s.sections).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.features.length) L.push((en ? 'Features: ' : '功能要求：') + g(s.features).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.tools.length) L.push((en ? 'Delivery: ' : '交付方式：') + g(s.tools).join(en ? ', ' : '、') + (en ? '.' : '。'));
      L.push(en ? 'Visual quality: clean, professional, consistent typography and color palette; high-resolution images/icons; pixel-perfect alignment; no placeholder text; output real files rather than descriptions.' : '视觉要求：干净专业、字体配色统一、高分辨率配图与图标、像素级对齐、无占位文字；必须产出真实可用文件而不是只写说明。');
      return L.join('\n');
    }
  },

  // ===================== 3. CODING =====================
  {
    id: 'coding', icon: '💻', name: { zh: '编程 / 网站', en: 'Coding / Web' },
    tagline: { zh: '网站、App、工具、脚本：点技术栈、语言、功能和部署方式。', en: 'Websites, apps, tools: pick stack, language, features and deployment.' },
    defaults: { types: ['网站'], stacks: ['纯 HTML/CSS/JS 单文件'], langs: ['JavaScript'], features: ['响应式', '浅色硬朗风'], deploy: ['本地直接运行'], detail: '' },
    fields: [
      { id: 'types', type: 'chips', title: { zh: '类型', en: 'Type' }, options: [
        ['网站', '网站', 'Website'], ['Web App', 'Web App', 'Web App'], ['桌面应用', '桌面应用', 'Desktop app'], ['CLI 工具', 'CLI 工具', 'CLI tool'],
        ['浏览器插件', '浏览器插件', 'Browser extension'], ['小程序', '小程序', 'Mini program'], ['API 后端', 'API 后端', 'Backend API']
      ]},
      { id: 'stacks', type: 'chips', title: { zh: '技术栈', en: 'Tech stack' }, options: [
        ['纯 HTML/CSS/JS 单文件', '纯 HTML/CSS/JS 单文件', 'Single-file HTML/CSS/JS'], ['React', 'React', 'React'], ['Vue', 'Vue', 'Vue'], ['Next.js', 'Next.js', 'Next.js'],
        ['Node.js', 'Node.js', 'Node.js'], ['Python', 'Python', 'Python'], ['Electron', 'Electron', 'Electron'], ['Tailwind CSS', 'Tailwind CSS', 'Tailwind CSS'], ['无框架', '无框架', 'No framework']
      ]},
      { id: 'langs', type: 'chips', title: { zh: '编程语言', en: 'Language' }, options: [
        ['JavaScript', 'JavaScript', 'JavaScript'], ['TypeScript', 'TypeScript', 'TypeScript'], ['Python', 'Python', 'Python'], ['Go', 'Go', 'Go'], ['Rust', 'Rust', 'Rust'], ['Java', 'Java', 'Java'], ['C#', 'C#', 'C#']
      ]},
      { id: 'features', type: 'chips', title: { zh: '功能', en: 'Features' }, options: [
        ['响应式', '响应式', 'Responsive'], ['浅色硬朗风', '浅色硬朗风', 'Light hard-edged UI'], ['深色模式', '深色模式', 'Dark mode'], ['登录注册', '登录注册', 'Auth'], ['本地存储', '本地存储', 'Local storage'],
        ['数据库', '数据库', 'Database'], ['导入/导出 JSON', '导入/导出 JSON', 'Import/export JSON'], ['多语言 i18n', '多语言 i18n', 'i18n'], ['API 调用', 'API 调用', 'API calls'], ['文件上传', '文件上传', 'File upload']
      ]},
      { id: 'deploy', type: 'chips', title: { zh: '部署 / 运行方式', en: 'Deploy / run' }, options: [
        ['本地直接运行', '本地直接运行', 'Run locally'], ['GitHub Pages', 'GitHub Pages', 'GitHub Pages'], ['Vercel', 'Vercel', 'Vercel'], ['Docker', 'Docker', 'Docker'], ['打包 exe', '打包 exe', 'Package exe']
      ]},
      { id: 'detail', type: 'textarea', title: { zh: '详细需求（自由填写）', en: 'Detailed requirements' }, placeholder: { zh: '例如：做一个提示词点菜台，支持勾选、实时输出、复制、保存方案……', en: 'e.g. build a prompt menu site with live output, copy and save...' } }
    ],
    build: function (s, lang) {
      const en = lang === 'en'; const g = (a) => a.map(x => en ? (window.PM_EN[x] || x) : x);
      const L = [];
      L.push(en ? '【Task】Build: ' + (s.types.length ? g(s.types).join(' / ') : 'software') + '.' : '【任务】制作：' + (s.types.length ? g(s.types).join(' / ') : '软件') + '。');
      if (s.stacks.length) L.push((en ? 'Tech stack: ' : '技术栈：') + g(s.stacks).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.langs.length) L.push((en ? 'Language: ' : '编程语言：') + g(s.langs).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.features.length) L.push((en ? 'Features: ' : '功能要求：') + g(s.features).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.deploy.length) L.push((en ? 'Deploy/run: ' : '部署/运行方式：') + g(s.deploy).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.detail.trim()) { L.push(''); L.push(en ? '【Detailed requirements】' : '【详细需求】'); L.push(s.detail.trim()); }
      L.push(en ? '【Quality】Production-ready, clean structure, real working code, no placeholders/TODO; verify it runs before delivering.' : '【质量要求】可运行的真实代码，结构清晰、无占位符、无 TODO，交付前实际运行验证。');
      return L.join('\n');
    }
  },

  // ===================== 4. DESIGN =====================
  {
    id: 'design', icon: '🎨', name: { zh: '设计 / 创意', en: 'Design / Creative' },
    tagline: { zh: '海报、Logo、UI、插画、3D：点类型、风格、画幅、细节与工具。', en: 'Posters, logos, UI, illustration, 3D: pick type, style, ratio, details and tool.' },
    defaults: { types: ['海报'], styles: ['极简'], ratio: '16:9', reqs: ['高分辨率 4K', '配色方案', '提供多方案'], tools: ['直接输出 SVG 代码'], detail: '' },
    fields: [
      { id: 'types', type: 'chips', title: { zh: '类型', en: 'Type' }, options: [
        ['海报', '海报', 'Poster'], ['Logo', 'Logo', 'Logo'], ['UI 界面', 'UI 界面', 'UI screen'], ['插画', '插画', 'Illustration'],
        ['3D 场景', '3D 场景', '3D scene'], ['头像', '头像', 'Avatar'], ['图标', '图标', 'Icon'], ['封面', '封面', 'Cover']
      ]},
      { id: 'styles', type: 'chips', title: { zh: '风格', en: 'Style' }, options: [
        ['极简', '极简', 'Minimal'], ['赛博朋克', '赛博朋克', 'Cyberpunk'], ['国潮', '国潮', 'Guochao'], ['二次元', '二次元', 'Anime'], ['写实', '写实', 'Photoreal'],
        ['扁平', '扁平', 'Flat'], ['复古', '复古', 'Retro'], ['未来感', '未来感', 'Futuristic'], ['硬朗工业', '硬朗工业', 'Hard industrial']
      ]},
      { id: 'ratio', type: 'radio', title: { zh: '画幅比例', en: 'Aspect ratio' }, options: [
        ['1:1', '1:1', '1:1'], ['16:9', '16:9', '16:9'], ['9:16', '9:16', '9:16'], ['4:3', '4:3', '4:3'], ['A4', 'A4', 'A4'], ['无限制', '无限制', 'Any']
      ]},
      { id: 'reqs', type: 'chips', title: { zh: '细节要求', en: 'Requirements' }, options: [
        ['高分辨率 4K', '高分辨率 4K', 'High-res 4K'], ['矢量 SVG 可编辑', '矢量 SVG 可编辑', 'Editable vector SVG'], ['透明背景', '透明背景', 'Transparent background'],
        ['配色方案', '配色方案', 'Color palette'], ['字体推荐', '字体推荐', 'Font suggestion'], ['提供多方案', '提供多方案', 'Multiple options'], ['细节描述完整', '细节描述完整', 'Full detailed description']
      ]},
      { id: 'tools', type: 'chips', title: { zh: '输出形式', en: 'Output' }, options: [
        ['直接输出 SVG 代码', '直接输出 SVG 代码', 'Output SVG code'], ['输出 Midjourney 提示词', '输出 Midjourney 提示词', 'Midjourney prompt'],
        ['输出 Stable Diffusion 提示词', '输出 Stable Diffusion 提示词', 'Stable Diffusion prompt'], ['输出 DALL·E 提示词', '输出 DALL·E 提示词', 'DALL·E prompt']
      ]},
      { id: 'detail', type: 'textarea', title: { zh: '详细描述（自由填写）', en: 'Detailed description' }, placeholder: { zh: '例如：一只戴耳机的蓝色大肥鱼坐在电脑前，霓虹灯背景……', en: 'e.g. a blue whale girl with headphones in front of a computer, neon background...' } }
    ],
    build: function (s, lang) {
      const en = lang === 'en'; const g = (a) => a.map(x => en ? (window.PM_EN[x] || x) : x);
      const L = [];
      L.push(en ? '【Task】Create: ' + (s.types.length ? g(s.types).join(' / ') : 'design') + '.' : '【任务】创作：' + (s.types.length ? g(s.types).join(' / ') : '设计') + '。');
      if (s.styles.length) L.push((en ? 'Style: ' : '风格：') + g(s.styles).join(en ? ', ' : '、') + (en ? '.' : '。'));
      L.push((en ? 'Aspect ratio: ' : '画幅比例：') + (en ? (window.PM_EN[s.ratio] || s.ratio) : s.ratio) + (en ? '.' : '。'));
      if (s.reqs.length) L.push((en ? 'Requirements: ' : '细节要求：') + g(s.reqs).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.tools.length) L.push((en ? 'Output format: ' : '输出形式：') + g(s.tools).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.detail.trim()) { L.push(''); L.push(en ? '【Detailed description】' : '【详细描述】'); L.push(s.detail.trim()); }
      L.push(en ? '【Quality】High completeness, rich layered detail, strong composition and color harmony, no crude shapes or low-quality output.' : '【质量要求】完成度高、层次细节丰富、构图与配色协调，拒绝粗糙、低质量、敷衍的产出。');
      return L.join('\n');
    }
  },

  // ===================== 5. WRITING =====================
  {
    id: 'writing', icon: '✍️', name: { zh: '写作 / 文案', en: 'Writing / Copy' },
    tagline: { zh: '脚本、文章、笔记、演讲稿、小说：点类型、语气、平台、字数与要求。', en: 'Scripts, articles, posts, speeches, stories: pick type, tone, platform, length and rules.' },
    defaults: { types: ['短视频脚本'], tones: ['专业'], platforms: ['通用'], length: 800, reqs: ['先列大纲', '多个标题备选', '避免 AI 味'], detail: '' },
    fields: [
      { id: 'types', type: 'chips', title: { zh: '类型', en: 'Type' }, options: [
        ['短视频脚本', '短视频脚本', 'Short video script'], ['公众号文章', '公众号文章', 'WeChat article'], ['小红书笔记', '小红书笔记', 'Xiaohongshu post'], ['演讲稿', '演讲稿', 'Speech'],
        ['小说/故事', '小说/故事', 'Novel / story'], ['学术论文', '学术论文', 'Academic paper'], ['广告文案', '广告文案', 'Ad copy'], ['邮件', '邮件', 'Email'], ['视频解说词', '视频解说词', 'Video narration']
      ]},
      { id: 'tones', type: 'chips', title: { zh: '语气', en: 'Tone' }, options: [
        ['专业', '专业', 'Professional'], ['幽默', '幽默', 'Humorous'], ['温柔', '温柔', 'Gentle'], ['犀利', '犀利', 'Sharp'], ['热血', '热血', 'Passionate'], ['悬疑', '悬疑', 'Suspenseful'], ['口语化', '口语化', 'Colloquial']
      ]},
      { id: 'platforms', type: 'chips', title: { zh: '平台', en: 'Platform' }, options: [
        ['抖音', '抖音', 'Douyin'], ['B站', 'B站', 'Bilibili'], ['小红书', '小红书', 'Xiaohongshu'], ['公众号', '公众号', 'WeChat Official'], ['知乎', '知乎', 'Zhihu'], ['通用', '通用', 'General']
      ]},
      { id: 'length', type: 'number', title: { zh: '篇幅（字数）', en: 'Length (characters)' }, default: 800 },
      { id: 'reqs', type: 'chips', title: { zh: '要求', en: 'Requirements' }, options: [
        ['先列大纲', '先列大纲', 'Outline first'], ['多个标题备选', '多个标题备选', 'Multiple title options'], ['加入金句/反转', '加入金句/反转', 'Punchlines / twists'],
        ['避免 AI 味', '避免 AI 味', 'Avoid AI tone'], ['分段+小标题', '分段+小标题', 'Sections & subheadings'], ['结尾号召', '结尾号召', 'Call to action'], ['口语化朗读顺口', '口语化朗读顺口', 'Smooth to read aloud']
      ]},
      { id: 'detail', type: 'textarea', title: { zh: '具体内容要求（自由填写）', en: 'Specific requirements' }, placeholder: { zh: '例如：主题是《为什么大肥鱼能火》，开头 3 秒抓人……', en: 'e.g. topic: why whale-girl pets became popular; hook in first 3 seconds...' } }
    ],
    build: function (s, lang) {
      const en = lang === 'en'; const g = (a) => a.map(x => en ? (window.PM_EN[x] || x) : x);
      const L = [];
      L.push(en ? '【Task】Write: ' + (s.types.length ? g(s.types).join(' / ') : 'content') + '.' : '【任务】写一篇：' + (s.types.length ? g(s.types).join(' / ') : '内容') + '。');
      if (s.tones.length) L.push((en ? 'Tone: ' : '语气：') + g(s.tones).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.platforms.length) L.push((en ? 'Platform: ' : '平台：') + g(s.platforms).join(en ? ', ' : '、') + (en ? '.' : '。'));
      L.push((en ? 'Length: about ' : '篇幅：约 ') + s.length + (en ? ' characters.' : ' 字。'));
      if (s.reqs.length) L.push((en ? 'Requirements: ' : '要求：') + g(s.reqs).join(en ? ', ' : '、') + (en ? '.' : '。'));
      if (s.detail.trim()) { L.push(''); L.push(en ? '【Details】' : '【具体内容要求】'); L.push(s.detail.trim()); }
      L.push(en ? '【Quality】Natural, specific, high information density, no clichés or filler; deliver a finished draft ready to publish.' : '【质量要求】自然具体、信息密度高、不空话套话，直接交付可发布的成稿。');
      return L.join('\n');
    }
  }
];

window.OFFICE_OPTS = [
  ['work', '工作汇报', 'Work report'], ['pitch', '融资路演', 'Investor pitch'], ['training', '培训课件', 'Training deck'],
  ['thesis', '毕业答辩', 'Thesis defense'], ['launch', '产品发布', 'Product launch'], ['sales', '销售方案', 'Sales proposal']
];


// id -> zh/en label map for all selectable options across categories
window.PM_EN = {}; window.PM_ZH = {};
window.PM_CATEGORIES.forEach(function (c) {
  (c.fields || []).forEach(function (f) {
    (f.options || []).forEach(function (o) {
      window.PM_ZH[o[0]] = o[1];
      window.PM_EN[o[0]] = o[2] || o[1];
    });
  });
});
