# Colorful — 基于色轮的主题色设计工具

一个交互式的主题色设计工具，通过可视化色轮选择色相，自动生成和谐的 Tailwind CSS 风格配色方案。

## 功能特性

- **色轮交互选色** — 在 Canvas 色轮上拖拽或点击，直观选择任意色相（0°-360°）
- **自动配色方案生成** — 根据所选色相，自动派生出 Surface（背景色系）和 Primary（主题色系）两种颜色角色
- **两种配色方案**
  - **互补色**（Complementary）：色轮对面，角度差 +180°，对比强烈
  - **邻近色**（Analogous）：色轮相邻，角度差 +30°，柔和协调
- **11 级色阶生成** — 自动生成 Tailwind 标准的 50/100/200/300/400/500/600/700/800/900/950 色阶，每级有精心调校的饱和度和亮度映射
- **亮色/暗色模式切换** — 通过反转色阶亮度实现暗黑主题，一键切换
- **颜色值复制** — 悬停色板显示 HEX / RGB / HSL 三种格式，点击即可复制 HEX 到剪贴板
- **实时预览** — 所有颜色变化通过 CSS 变量注入，页面实时响应更新
- **高 DPI 适配** — Canvas 色轮支持 Retina 等高分辨率屏幕
- **触摸设备支持** — 使用 Pointer Events API 统一处理鼠标和触摸交互

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| [React](https://react.dev) | 19 | UI 框架 |
| [TypeScript](https://www.typescriptlang.org) | 5.9 | 类型安全的 JavaScript 超集 |
| [Vite](https://vite.dev) | 8 | 极速构建工具 |
| [Tailwind CSS](https://tailwindcss.com) | 4 | 原子化 CSS 框架 |
| [Lucide React](https://lucide.dev) | 1.7 | SVG 图标库 |

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9（或其他包管理器 pnpm / yarn）

### 安装与运行

```bash
# 克隆项目
git clone <仓库地址>
cd colorful

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

开发服务器启动后，浏览器访问 `http://localhost:5173` 即可看到应用。

### 其他命令

```bash
# 生产环境构建
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
```

## 项目结构

```
colorful/
├── index.html                      # HTML 入口文件
├── package.json                    # 项目依赖与脚本配置
├── vite.config.ts                  # Vite 构建工具配置
├── tsconfig.json                   # TypeScript 根配置
├── tsconfig.app.json               # 应用代码 TS 配置
├── tsconfig.node.json              # Node.js 工具代码 TS 配置
├── eslint.config.js                # ESLint 代码检查配置
│
├── public/
│   └── favicon.svg                 # 网站图标
│
└── src/
    ├── main.tsx                    # React 应用挂载入口
    ├── App.tsx                     # 根组件，整体页面布局
    ├── index.css                   # 全局样式 & Tailwind 主题变量定义
    │
    ├── components/                 # UI 组件
    │   ├── ColorWheel.tsx          # 色轮交互组件（Canvas 绘制）
    │   ├── ColorSwatchGrid.tsx     # 颜色色板网格展示
    │   ├── ContentPreview.tsx      # 右侧内容预览面板
    │   ├── SchemeSelector.tsx      # 配色方案选择器
    │   └── ThemePanel.tsx          # 左侧主题控制面板
    │
    ├── hooks/
    │   └── useThemeColor.ts        # 主题色状态管理 Hook
    │
    └── utils/
        └── color.ts                # 颜色计算与转换核心逻辑
```

## 核心实现原理

### 颜色计算（HSL 色彩模型）

所有颜色基于 **HSL（色相、饱和度、亮度）** 色彩模型计算：

- **色相（Hue）**：由色轮交互控制，范围 0°-360°
- **饱和度（Saturation）**：按色阶预设映射，中间色阶（500-600）饱和度最高（70-72%），两端递减
- **亮度（Lightness）**：按色阶预设映射，从 50 级的 97% 到 950 级的 10%

### 配色方案

| 方案 | 算法 | 视觉效果 |
|------|------|----------|
| 互补色 | `Primary = (Surface色相 + 180°) % 360` | 强烈对比，醒目 |
| 邻近色 | `Primary = (Surface色相 + 30°) % 360` | 柔和协调，统一 |

### 暗黑模式

通过**反转色阶索引**实现：将 LIGHTNESS_MAP 和 SATURATION_MAP 的读取顺序倒转，使原本最亮的 50 号色变为最暗（对应 950 的亮度值），反之亦然。无需额外定义暗色主题变量。

### 数据流架构

```
用户交互（拖拽色轮 / 切换方案 / 暗黑切换）
         ↓
   useThemeColor()  ← 状态中心（hue, scheme, isDark）
         ↓
   generateThemeVars()  ← 颜色计算（color.ts）
         ↓
   applyTheme()  → document.documentElement CSS 变量
         ↓
   所有使用 var(--color-surface-N) / var(--color-primary-N) 的元素自动更新
```

### 色轮渲染

使用 Canvas 2D API 的 `createConicGradient()` 绘制色相渐变环，支持：
- 高 DPI 显示（通过 `devicePixelRatio` 倍率缩放）
- 选中指示器（白边 + 彩色圆点 + 阴影效果）
- 拖拽交互（Pointer Events API + `setPointerCapture`）
- 环形区域判断（`atan2` 角度计算 + 内外半径距离判定）

## 使用说明

1. **选择背景色相** — 在左侧色轮上拖动或点击，选择你想要的背景色相角度
2. **选择配色方案** — 使用下拉菜单在「互补色」和「邻近色」之间切换
3. **切换暗黑模式** — 点击页面右上角或面板中的太阳/月亮图标
4. **查看配色效果** — 右侧面板实时展示 Surface 和 Primary 的完整色阶，以及排版、色块、图标等预览效果
5. **复制颜色值** — 悬停任意色板查看 HEX/RGB/HSL 值，点击即可复制 HEX 值到剪贴板

## 许可证

MIT
