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
      poly: [], delivery: [], extraDelivery: '', stack: true,
      mqModel: true, mqPropFaces: 100000, mqBuildingFaces: 5000000,
      mqFit: true, mqGapMM: 0, mqEmbedCM: 2,
      mqScene: true, mqAudit: true,
      tier: 'supernova', audio: ['24-bit/96kHz 无损音源', '7.1.4 声道 / Dolby Atmos 风格', 'HRTF 双耳耳机渲染', '光线追踪房间声学 / 卷积混响', 'MetaSounds 程序化音效', 'Quartz 节拍同步', '自适应动态恐怖配乐', '18Hz 次声波压迫感', 'AI 语音/怪物咆哮/异常变调人声', '音画同步 ≤ 20ms', '无爆音/削波/底噪']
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
        ['Niagara 粒子/流体/火焰/烟雾/火花', 'Niagara 粒子/流体/火焰/烟雾/火花', 'Niagara particles / fluids / fire / smoke / sparks'], ['Chaos 物理/破坏/布料', 'Chaos 物理/破坏/布料', 'Chaos physics / destruction / cloth'], ['MetaSounds/Quartz/3D 空间音频', 'MetaSounds/Quartz/3D 空间音频', 'MetaSounds / Quartz / 3D spatial audio'],
        ['Path Tracing 1024/4096 采样', 'Path Tracing 1024/4096 采样', 'Path tracing 1024/4096 spp'], ['MegaLights 十万/百万级动态光源', 'MegaLights 十万/百万级动态光源', 'MegaLights 100k–1M dynamic lights'], ['16K–32K VSM 阴影', '16K–32K VSM 阴影', '16K–32K VSM shadows'], ['16K–32K PBR 贴图 + 16-bit 置换 + Nanite Tessellation', '16K–32K PBR 贴图 + 16-bit 置换 + Nanite Tessellation', '16K–32K PBR + 16-bit displacement + Nanite tessellation'],
        ['高压电弧/闪电链/球状闪电/等离子体', '高压电弧/闪电链/球状闪电/等离子体', 'High-voltage arcs / chain lightning / ball lightning / plasma'], ['短路爆闪/变压器爆炸放电/垂落电线电火花/EMP', '短路爆闪/变压器爆炸放电/垂落电线电火花/EMP', 'Short-circuit flashes / transformer explosion discharge / sparking live wires / EMP'], ['静电尘埃/电视雪花噪点/幽灵粒子/黑雾触手', '静电尘埃/电视雪花噪点/幽灵粒子/黑雾触手', 'Static dust / TV static noise / ghost particles / black mist tendrils'], ['4K/8K 120fps 目标 + 拍照模式/Path Tracing 截图', '4K/8K 120fps 目标 + 拍照模式/Path Tracing 截图', '4K/8K 120fps target + photo mode / path-traced screenshots']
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
      { id: 'mqModel', type: 'toggle', title: { zh: '超爆炸模型精度（独立精雕高模 / 禁止基础几何体 / 工业级硬表面 / 多变体 / 8K PBR / 人物多面体）', en: 'Ultra-explosive model precision (unique sculpted high-poly / no primitives / industrial hard-surface / variants / 8K PBR / polyhedral character)' }, hint: { zh: '细节爆炸、模型爆炸、贴图爆炸；每颗螺丝都是真几何，禁止复制粘贴千篇一律。', en: 'Detail/material/model explosion; every screw is real geometry; no copy-paste repetition.' } },
      { id: 'mqPropFaces', type: 'number', title: { zh: '单个小道具面数下限', en: 'Min triangles per small prop' }, default: 100000, when: (s) => s.mqModel },
      { id: 'mqBuildingFaces', type: 'number', title: { zh: '单个建筑/大型结构面数下限', en: 'Min triangles per building/large structure' }, default: 5000000, when: (s) => s.mqModel },
      { id: 'mqFit', type: 'toggle', title: { zh: '零悬浮 · 零穿模 · 零漏光（贴地贴墙 / 固定件 / 墙厚楼板门窗框 / 物理校验 / 1:1 比例）', en: 'Zero floating · zero clipping · zero light leaks (grounded / mounts / thick walls & frames / physics check / 1:1 scale)' }, hint: { zh: '所有物体必须落座在支撑面上，有真实固定件，禁止悬空、穿插、陷地、漏光。', en: 'Everything must rest on supports with real mounts; no hovering, interpenetration, sinking or light leaks.' } },
      { id: 'mqGapMM', type: 'number', title: { zh: '最大允许悬浮间隙（mm）', en: 'Max allowed floating gap (mm)' }, default: 0, when: (s) => s.mqFit },
      { id: 'mqEmbedCM', type: 'number', title: { zh: '最大允许嵌入墙/地深度（cm）', en: 'Max allowed wall/floor embedding (cm)' }, default: 2, when: (s) => s.mqFit },
      { id: 'mqScene', type: 'toggle', title: { zh: '电影置景级超爆炸场景（每平方厘米细节 / 灯光爆炸 / 粒子爆炸 / 镜头感爆炸）', en: 'Film-set-grade ultra-explosive scene (per-cm² detail / lighting & particle & cinematic explosion)' }, hint: { zh: '每平方厘米都有微观细节，任意一帧都是电影概念图。', en: 'Micro detail in every cm²; any frame is a film concept-art still.' } },
      { id: 'mqAudit', type: 'toggle', title: { zh: '全场景自动审计 + 360° 验收截图（悬浮/穿模/缺材质/破面/漏光全部必须为 0）', en: 'Full-scene automated audit + 360° acceptance screenshots (floating/clipping/missing material/broken faces/light leaks all must be 0)' }, hint: { zh: '自动修复循环直到全 0，附 360° 截图 + 白模/线框叠加 + 面数统计 + 审计报告。', en: 'Auto-fix loop until all zeros; attach 360° shots + clay/wireframe overlay + polycount stats + audit report.' } },
      { id: 'tier', type: 'radio', title: { zh: '堆料档位（越往后越爆炸）', en: 'Stacking tier (more explosive each step)' }, hint: { zh: '超新星 Level 4 = 1 亿–3 亿面主角/怪物、1000 亿面场景、4096 采样光追、百万光源、电弧/闪电/等离子全开、32K 贴图。', en: 'Supernova Lv4 = 100M–300M tris characters, 100B tris scene, 4096spp path tracing, 1M lights, arcs/lightning/plasma, 32K textures.' }, options: [
        ['explode', '超爆炸', 'Ultra-Explosive'], ['nuke', '核爆', 'Nuke'], ['bigbang', '宇宙大爆炸 Level 3', 'Big Bang Lv3'], ['supernova', '超新星 Level 4 终极爆炸（电弧/闪电/等离子全开）', 'Supernova Lv4 (arc/lightning/plasma maxed)']
      ]},
      { id: 'audio', type: 'chips', title: { zh: '音质与音频模型（发烧级 / 影院级）', en: 'Audio quality & audio models (audiophile / cinema)' }, options: [
        ['24-bit/96kHz 无损音源', '24-bit/96kHz 无损音源', '24-bit/96kHz lossless audio'], ['7.1.4 声道 / Dolby Atmos 风格', '7.1.4 声道 / Dolby Atmos 风格', '7.1.4 / Dolby Atmos style'], ['HRTF 双耳耳机渲染', 'HRTF 双耳耳机渲染', 'Binaural HRTF rendering'],
        ['光线追踪房间声学 / 卷积混响', '光线追踪房间声学 / 卷积混响', 'Ray-traced room acoustics / convolution reverb'], ['声音反射/衍射/遮挡', '声音反射/衍射/遮挡', 'Sound reflection / diffraction / occlusion'], ['材质脚步切换', '材质脚步切换', 'Material-aware footsteps'],
        ['MetaSounds 程序化音效', 'MetaSounds 程序化音效', 'MetaSounds procedural SFX'], ['Quartz 节拍同步', 'Quartz 节拍同步', 'Quartz beat sync'], ['自适应动态恐怖配乐', '自适应动态恐怖配乐', 'Adaptive horror score'],
        ['18Hz 次声波压迫感', '18Hz 次声波压迫感', '18Hz infrasound pressure'], ['心跳/呼吸随恐惧值变化', '心跳/呼吸随恐惧值变化', 'Heartbeat/breath tied to fear'], ['AI 语音/怪物咆哮/异常变调人声', 'AI 语音/怪物咆哮/异常变调人声', 'AI voice / monster growls / pitch-shifted voices'],
        ['音画同步 ≤ 20ms', '音画同步 ≤ 20ms', 'A/V sync ≤ 20ms'], ['无爆音/削波/底噪', '无爆音/削波/底噪', 'No clipping / noise / pops'], ['音量分类设置（主/音乐/音效/环境/语音/UI）', '音量分类设置（主/音乐/音效/环境/语音/UI）', 'Per-bus volume settings'], ['耳机声像定位验收', '耳机声像定位验收', 'Headphone localization acceptance']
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
      if (s.mqModel || s.mqFit || s.mqScene || s.mqAudit) {
        L.push('');
        L.push(en ? '【Model & scene quality · ULTRA-EXPLOSIVE stacking (no explosion, no life)】' : '【模型与场景质量 · 超爆炸堆料条款（不爆炸不成活）】');
        L.push(en ? 'This is not "good enough" — this is ultra-explosive visual bombardment maxing out the engine and GPU: detail explosion, density explosion, model explosion, lighting explosion, realism explosion, texture explosion, particle explosion; every frame is wallpaper-grade; holds up at 500% zoom under a microscope.' : '这不是“做个差不多”，这是把引擎和硬件榨干的超爆炸级视觉轰炸：细节爆炸、密度爆炸、模型爆炸、光影爆炸、真实感爆炸、贴图爆炸、粒子爆炸、材质爆炸，每一帧都是壁纸级爆炸画面，任何镜头拉近 500% 都经得起显微镜级审视。');
        if (s.mqModel) {
          L.push(''); L.push(en ? '◆ Model: ultra-explosive precision, no perfunctory geometry' : '◆ 一、模型：超爆炸精度，禁止一切敷衍');
          L.push(en ? '- Every visible object is an independent sculpted high-poly asset; no primitive cubes/cylinders/spheres, whitebox, low-poly, placeholders, billboards/paper cutouts, or default engine assets; even distant LODs are refined high-poly.' : '- 全场景每一个可见物体都必须是独立精雕高模，禁止任何基础几何体、方块、圆柱、球体、白模、低模、占位物、布告板/纸片贴图、引擎默认资产；远景 LOD 也必须高模精修。');
          L.push(en ? '- Polycount explosion: small prop ≥ ' + Number(s.mqPropFaces).toLocaleString('en-US') + ' tris; building/large structure ≥ ' + Number(s.mqBuildingFaces).toLocaleString('en-US') + ' tris; total scene ≥ multi-billion tris (Nanite), LOD0 in max quality.' : '- 面数爆炸：单个小道具 ≥ ' + fmtN(s.mqPropFaces) + ' 三角面，单个建筑/大型结构 ≥ ' + fmtN(s.mqBuildingFaces) + ' 三角面，整个场景总面数拉爆（Nanite 虚拟几何体承载）；最高画质全程 LOD0。');
          L.push(en ? '- Every model carries full industrial hard-surface detail: bolts, rivets, screws, weld seams, clamps, flanges, pipes, valves, joints, bevels, grooves, grilles, louvres, nameplates, handles, keyholes, hinges, window/door frames, sills, seal strips, skirting, drip edges, drains, cracks, scratches, rust, peeling paint, stains, dust, moss, water marks, fingerprints, worn edges — every screw is real geometry, not painted on.' : '- 每个模型必须带全套工业级硬表面细节：螺栓、铆钉、螺丝、焊点、焊缝、卡箍、法兰、管线、阀门、接缝、倒角、凹槽、栅格、百叶、铭牌、门把、锁孔、合页、窗框、窗台、密封条、踢脚线、滴水线、排水口、裂纹、划痕、锈蚀、掉漆、污渍、灰尘、青苔、水痕、指纹、磨损边——每颗螺丝都是真几何，不是贴图糊弄。');
          L.push(en ? '- Massive variants: no copy-paste repetition; every instance differs in orientation/position/scale/material/decals/wear/clutter; no two corners look the same.' : '- 同类物体必须有大量变体：禁止复制粘贴千篇一律，每个实例至少在朝向/位置/尺寸/材质/贴花/磨损/杂物上不同；全场景资产变体数量爆炸，没有两个一模一样的角落。');
          L.push(en ? '- Material explosion: 8K–16K PBR everywhere with normal/height/displacement/POM parallax/curvature/cavity/AO/roughness/metalness/clearcoat/anisotropy/SSS/translucency; zero pink/checkerboard/missing textures, zero flat color, zero stretched UVs, broken faces, inverted normals, NaN, non-uniform scale.' : '- 材质爆炸：全部 8K–16K PBR 贴图，法线/高度/置换/视差 POM/曲率/腔体/AO/粗糙度/金属度/清漆/各向异性/次表面散射/透光全通道齐备；绝对禁止粉红材质、棋盘格、缺贴图、纯色平涂、拉伸 UV、破面、反面、NaN 爆面、非均匀缩放。');
          L.push(en ? '- Character: protagonist ≥ 10M–30M tris, true 3D polyhedral high-poly (multi-angle facets / layered structure, no paper/billboard/stick figure); digital-human pores/vellus hair/SSS/Groom strands/corneal iris/fabric/leather/metal buckles; MetaHuman rig + Motion Matching; Chaos Cloth/Flesh fully on.' : '- 人物：主角 ≥ 1000 万–3000 万三角面，必须是真正立体多面体高模（多角度切面/层叠结构，非纸片/布告板/球棍人）；数字人级皮肤毛孔汗毛、SSS、Groom 数万根发丝、眼球角膜虹膜、布料纤维、皮革金属扣件；MetaHuman 级绑定与 Motion Matching；Chaos Cloth/Flesh 全开。');
        }
        if (s.mqFit) {
          L.push(''); L.push(en ? '◆ Fit & anti-clipping: zero floating, zero clipping, zero light leaks' : '◆ 二、贴合与防穿模：零悬浮、零穿插、零漏光');
          L.push(en ? '- Hard ground/wall fit: every object bottom rests exactly on its support; downward raycast shows gap ≤ ' + s.mqGapMM + 'mm (0 floating); no sinking, floor penetration, hovering, or half-embedded walls.' : '- 贴地/贴墙硬约束：所有物体底面必须精确落座在支撑面上，射线向下检测底部间隙 ≤ ' + s.mqGapMM + 'mm（0 悬浮）；禁止陷地、穿地、悬空、半截插进墙里。');
          L.push(en ? '- Wall/ceiling/placed items need real mounts: triangle brackets, expansion bolts, hangers, steel cables, clamps, bases, table legs, shelves, pipe hangers, AC outdoor-unit brackets, sign steel frames, lamp cables — visibly anchored.' : '- 墙挂/吊挂/摆放物必须有真实固定件和支撑结构：三角支架、膨胀螺栓、吊杆、钢索、卡箍、底座、桌腿、货架、管线吊架、空调外机支架、招牌钢架、灯带吊线——看得见怎么贴牢的。');
          L.push(en ? '- Clipping = 0: convex-hull/AABB intersection checks + physics colliders matching silhouette; zero interpenetration; wall embedding ≤ ' + s.mqEmbedCM + 'cm; stable stacking.' : '- 穿模检测 = 0：凸包/包围盒相交检测 + 物理碰撞体与模型外形匹配；物体之间零穿插，贴墙嵌入深度 ≤ ' + s.mqEmbedCM + 'cm，堆叠稳定。');
          L.push(en ? '- Complete architecture: thick walls/floors/slabs, door/window frames, corner trims, complete ceilings, no hollow backs, no light leaks at seams, no holes, no void beyond the map.' : '- 建筑结构完整：墙有厚度、楼板有厚度、门窗有框、阴阳角收边、天花板完整、背面不镂空、接缝不漏光、无空洞、无地图外虚空穿帮。');
          L.push(en ? '- Physics simulation check: run gravity test; everything lands without penetration, stacks stay stable.' : '- 物理模拟校验：运行物理引擎重力测试，所有物体落地不穿、堆叠不塌、可碰撞物体不穿透。');
          L.push(en ? '- Scale calibration: 1:1 real-world dimensions (door 2.1m, step 15cm, handrail 1m) with a 1.7m human reference; no stretched scaling.' : '- 比例校准：全局 1:1 真实尺寸（门 2.1m、台阶 15cm、扶手 1m），以 1.7m 人物为尺，禁止拉伸变形。');
        }
        if (s.mqScene) {
          L.push(''); L.push(en ? '◆ Scene: film-set-grade ultra-explosive visuals' : '◆ 三、场景：电影置景级超爆炸视觉');
          L.push(en ? '- Hand-refine key areas + PCG/procedural detail fill; micro detail in every square centimeter: ground-hugging stain decals, puddle reflections, fallen leaves, dust, paper scraps, weeds, moss, vines, graffiti, posters, notices, sagging cables, utility poles, AC units, security grilles, drying racks, trash bins, street signs, broken glass, steam, rain streaks.' : '- 关键区域手工精修 + PCG 程序化细节补满，每平方厘米都有微观细节：污渍贴花贴地、积水倒影、落叶、灰尘、纸屑、杂草、苔藓、藤蔓、涂鸦、海报、告示、线缆垂坠、电线杆、空调外机、防盗网、晾衣架、垃圾桶、路牌、破玻璃、蒸汽、雨丝。');
          L.push(en ? '- Lighting explosion: Lumen + hardware RT + MegaLights + Path Tracing + volumetric light/fog/clouds + god rays + neon city lights + mirror puddle reflections + day/night cycle + heavy rain/snow/thunderstorm + lens flare + film grain + chromatic aberration + cinematic HDR/ACES grading.' : '- 灯光爆炸：Lumen + 硬件光追 + MegaLights + Path Tracing + 体积光/体积雾/体积云 + 丁达尔光 + 霓虹万家灯火 + 积水镜面反射 + 动态昼夜 + 暴雨暴雪雷暴闪电 + 镜头眩光 + 胶片颗粒 + 色散 + 电影级 HDR/ACES 调色。');
          L.push(en ? '- Particle explosion: Niagara fluids/fire/smoke/steam/sparks/embers/debris/glass shards/leaves/paper/rain ripples/dust/birds/aero trails; any frame is a film concept-art still.' : '- 粒子爆炸：Niagara 流体/火焰/烟雾/蒸汽/火花/余烬/碎屑/玻璃渣/落叶/飞纸/雨滴涟漪/灰尘/飞鸟/气动尾迹，随便截一帧都是电影概念图。');
          L.push(en ? '- Cinematic explosion: every shot has foreground/midground/background depth, occlusion, layered lighting, environmental storytelling, lived-in feel, ruins, epic scale, photorealistic / hyper-realistic / 8K / film-grade CG / real-camera look.' : '- 镜头感爆炸：每一处构图有前景/中景/远景纵深、遮挡、光影层次、氛围叙事、烟火气、废墟感、史诗感、压迫感、超写实 photorealistic / hyper-realistic / 8K / 电影级 CG / 实景拍摄般。');
        }
        if (s.mqAudit) {
          L.push(''); L.push(en ? '◆ Automated audit & acceptance: numbers or it did not happen' : '◆ 四、自动审计与验收：数字说话，没证据不算完成');
          L.push(en ? '- Run a full-scene automated audit before delivery; the report must be all zeros: floating = 0 | not on ground/wall = 0 | clipping = 0 | missing/pink material = 0 | broken/inverted/NaN faces = 0 | light leak/holes = 0 | non-uniform scale = 0 | placeholders/primitives = 0. If any is non-zero, auto-fix loop until all zeros before delivering.' : '- 交付前必须运行全场景自动审计，输出报告且必须全部为 0：悬浮物体 = 0 ｜ 未贴墙/未落地 = 0 ｜ 穿模/穿插 = 0 ｜ 缺材质/粉红材质 = 0 ｜ 破面/反面/NaN = 0 ｜ 漏光/空洞 = 0 ｜ 非均匀缩放 = 0 ｜ 占位/基础几何体 = 0；如果任一不为 0，必须自动修复循环直到全为 0，再交付。');
          L.push(en ? '- Provide evidence: 360° surround screenshots (top-down / look-up / ground-level / wall-side / corners / ceiling / contact close-ups) + clay/wireframe overlay screenshots + polycount stats + audit report text; missing evidence = not done; no fake claims.' : '- 必须附验收证据：360° 环绕截图（俯视/仰视/贴地/贴墙/角落/天花板/物体接触特写）+ 白模/线框叠加截图 + 面数统计截图 + 审计报告文本；缺证据直接判定未完成，不许虚报、不许嘴说做到。');
        }
      }
      var _tierZh = {
        explode: '【堆料档位：超爆炸】细节爆炸、模型爆炸、贴图爆炸；主角 ≥ 1000 万–3000 万面，场景 ≥ 10 亿–50 亿面；Lumen + 硬件光追 + Nanite + 8K–16K PBR；零悬浮/零穿模/零漏光。',
        nuke: '【堆料档位：核爆】角色 ≥ 3000 万–5000 万面，小道具 ≥ 50 万–200 万面，建筑 ≥ 2000 万–5000 万面，场景 ≥ 50 亿面；Path Tracing、MegaLights、Nanite、8K–16K PBR、电影级调色全开。',
        bigbang: '【堆料档位：宇宙大爆炸 · Level 3】主角/怪物 ≥ 5000 万–1 亿面，小道具 ≥ 100 万–1000 万面，建筑 ≥ 1 亿面，场景总面数 ≥ 100 亿–500 亿面（Nanite 承载，LOD0）；Path Tracing 1024+ 采样、MegaLights 十万级光源、16K VSM、16-bit 置换+Nanite Tessellation；24-bit/96kHz 音源、7.1.4/Atmos、HRTF 双耳、光线追踪房间声学、18Hz 次声波、AI 语音/怪物咆哮、音画同步 ≤ 20ms；4K/8K 120fps、HDR10/ACES、拍照模式。',
        supernova: '【堆料档位：超新星 · Level 4 终极爆炸（电弧/闪电/等离子全开）】主角/怪物 ≥ 1 亿–3 亿三角面，单个小道具 ≥ 500 万–5000 万面，单个建筑/大型结构 ≥ 5 亿面，整场景总三角面 ≥ 1000 亿面（Nanite 虚拟几何体承载，最高画质全程 LOD0）；Path Tracing 每像素 4096+ 采样、MegaLights 百万级动态光源、16K–32K 阴影、32K PBR 贴图 + 16-bit 置换 + Nanite Tessellation + 视差 POM；高压电弧/闪电链/球状闪电/等离子体/空气电离/静电尘埃/短路爆闪/变压器爆炸放电/垂落电线电火花/电视雪花/EMP 电磁脉冲全开——蓝白色电弧强光照亮整条走廊，金属表面真实导电反光；声音 24-bit/96kHz 无损 + 7.1.4 Atmos 风格 + HRTF 双耳 + 光线追踪房间声学 + 18Hz 次声波 + 自适应恐怖配乐 + AI 语音/怪物咆哮/异常变调人声 + 音画同步 ≤ 10ms + 无爆音/削波/底噪；4K/8K 120fps 目标 + HDR10/ACES 电影调色 + 暗角/色散/胶片颗粒/镜头脏污/镜头眩光；随便截一帧都是电影海报。'
      };
      var _tierEn = {
        explode: '[Stacking tier: Ultra-Explosive] Detail/material/model explosion; protagonist 10M–30M tris, scene 1B–5B tris; Lumen + hardware RT + Nanite + 8K–16K PBR; zero floating/clipping/light leaks.',
        nuke: '[Stacking tier: Nuke] Character 30M–50M tris, small props 500k–2M, buildings 20M–50M, scene 5B+ tris; Path Tracing, MegaLights, Nanite, 8K–16K PBR, cinematic grading all on.',
        bigbang: '[Stacking tier: Big Bang Lv3] Protagonist/monster 50M–100M tris, props 1M–10M, buildings 100M+, scene 10B–50B tris (Nanite, LOD0); Path tracing 1024+ spp, MegaLights 100k+ lights, 16K VSM, 16-bit displacement + Nanite tessellation; 24-bit/96kHz audio, 7.1.4/Atmos, HRTF binaural, ray-traced room acoustics, 18Hz infrasound, AI voice/monster growls, A/V sync ≤ 20ms; 4K/8K 120fps, HDR10/ACES, photo mode.',
        supernova: '[Stacking tier: Supernova · Level 4 ultimate explosion (arc/lightning/plasma maxed)] Protagonist/monster 100M–300M tris, small props 5M–50M, building 500M+, total scene 100B+ tris (Nanite, LOD0); Path tracing 4096+ spp, MegaLights 1M dynamic lights, 16K–32K shadows, 32K PBR + 16-bit displacement + Nanite tessellation + POM; high-voltage arcs, chain lightning, ball lightning, plasma, air ionization, static dust, short-circuit flashes, transformer explosion discharge, dangling live wires sparking, TV static, EMP pulse all on — blue-white arc light illuminates corridors, conductive metal reflections; 24-bit/96kHz lossless audio + 7.1.4 Atmos style + HRTF binaural + ray-traced room acoustics + 18Hz infrasound + adaptive horror score + AI voice/monster growls/pitch-shifted voices + A/V sync ≤ 10ms + no clipping/noise; 4K/8K 120fps target + HDR10/ACES + vignette/aberration/film grain/lens dirt/flare; every visible object independently hand-sculpted, zero repetition, zero placeholders, any frame is a film poster.'
      };
      if (s.tier) { L.push(''); L.push(en ? (_tierEn[s.tier] || _tierEn.supernova) : (_tierZh[s.tier] || _tierZh.supernova)); }
      if (s.audio && s.audio.length) {
        L.push('');
        L.push(en ? '◆ Audio quality & audio models (audiophile / cinema grade)' : '◆ 音质与音频模型（发烧级 / 影院级）');
        L.push('- ' + s.audio.map(function (x) { return en ? (window.PM_EN[x] || x) : x; }).join(en ? ', ' : '、') + (en ? '.' : '。'));
        L.push(en ? 'Audio specs: 24-bit/96kHz lossless source, no clipping/pops/noise, A/V sync ≤ 10–20ms, 7.1.4 channel support, Dolby Atmos / DTS:X style spatial audio, headphone binaural HRTF, accurate 3D localization; ray-traced room acoustics/convolution reverb, reflection/diffraction/occlusion, material footsteps, Doppler, dynamic reverb zones; MetaSounds + Quartz sync + adaptive dynamic score; 18Hz infrasound pressure, heartbeat/breath, AI voice/monster growls/pitch-shifted voices; per-bus volume settings (master/music/SFX/ambience/voice/UI); headphone localization acceptance.' : '音频规格：24-bit/96kHz PCM 无损级音源、无爆音、无削波、无底噪、音画同步 ≤ 10–20ms、支持 7.1.4 声道、Dolby Atmos / DTS:X 风格空间音频、耳机双耳 HRTF 渲染、3D 空间声像定位准确（闭眼能听出脚步方向）；光线追踪房间声学/卷积混响、声音反射/衍射/遮挡、材质脚步（木地板/积水/瓷砖/地毯/玻璃渣）、多普勒、动态混响区、墙后闷响；MetaSounds 程序化合成音效 + Quartz 节拍同步 + 自适应动态配乐；心跳/呼吸/低频次声波 18Hz 压迫感、AI 语音/怪物咆哮/异常变调人声；支持音量分类设置（主/音乐/音效/环境/语音/UI）与静音；耳机声像定位验收。');
      }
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
