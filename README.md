# 🍜 提示词点菜台 · Prompt Menu

一个**纯前端、无后端、零依赖、可静态托管**的提示词生成网站：像点菜一样勾选品类与要求，右侧实时拼出一整段可直接交给 AI 的提示词。

支持多品类与中英文：

- 🎮 游戏（UE 5.8 / Unity 6 / Godot 4 / 本机查找 / 网上下载，3A 画面技术全拉满，人物/场景面数硬指标，主菜单/设置/无边框窗口/快捷方式/打包）
- 📊 办公 / PPT（用途、页数、风格、结构、功能、交付方式）
- 💻 编程 / 网站（类型、技术栈、语言、功能、部署）
- 🎨 设计 / 创意（类型、风格、画幅、要求、输出形式）
- ✍️ 写作 / 文案（类型、语气、平台、篇幅、要求）
- 全局「附加逆天提示词」：超频开头语、反偷懒验收铁律、只读只输出提示词、自定义追加
- 界面语言：中文 / English；输出语言：自动 / 中文 / English / 双语
- 实时输出、复制、下载 .txt、保存/读取方案（localStorage）、重置分类

## 运行

纯静态，不需要任何构建或后端：

```bash
# 任意静态服务器均可，例如
python -m http.server 8790
```

或直接双击 `index.html`（无需网络；数据文件以 `<script>` 方式加载，file:// 也能用）。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库（例如 `prompt-menu`）。
2. 把本目录全部文件推到 `main` 分支。
3. 仓库 **Settings → Pages → Build and deployment**：Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`，保存。
4. 一分钟后访问 `https://<用户名>.github.io/prompt-menu/`。

也可以用 `gh-pages` 分支、Vercel、Netlify、Cloudflare Pages 等任意静态托管。

## 目录结构

```
prompt-menu/
├─ index.html
├─ css/style.css          # 浅色硬朗直角风格
├─ js/app.js              # 状态机 / 渲染 / 生成 / 复制 / 存储
├─ data/categories.js     # 所有分类、字段、选项与提示词拼装逻辑（中英）
├─ README.md
└─ LICENSE
```

## 加一个新分类

在 `data/categories.js` 的 `PM_CATEGORIES` 数组里加一个对象即可：`id / icon / name{zh,en} / tagline{zh,en} / defaults / fields[] / build(v, lang)`。`fields` 支持 `radio / chips / toggle / text / textarea / number`，每个选项写成 `[id, 中文, English]`。不用改 `app.js`。

## 隐私

页面的勾选状态只保存在你本机浏览器的 `localStorage`（键 `prompt-menu-v2`），没有任何网络请求或数据上传。

## License

MIT
