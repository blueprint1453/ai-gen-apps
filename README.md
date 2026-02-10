# My App

整合 Color Art 和 Poker Master 的工具集合平台。

## 📦 包含的应用

### 🎨 Color Art - 颜色艺术工坊
一个功能丰富的颜色工具集，面向程序员、UI设计师和产品经理。

**功能特性：**
- 🔄 颜色格式转换（HEX、RGB、HSL、HSV）
- 🎨 精选颜色库（Material Design、Flat UI等）
- 🌈 渐变色生成器
- 💫 CSS阴影效果工具
- ⭐ 收藏功能
- 📜 历史记录

### 🃏 Poker Master - 扑克大师
德州扑克学习和策略分析工具。

**功能特性：**
- 🃏 牌型大小学习
- 📖 术语词典
- 🎯 常用策略
- 📊 手牌概率分析
- 🧮 胜率计算器
- ⚡ 影响因素分析

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
my-app/
├── src/
│   ├── apps/                      # 子应用目录
│   │   ├── color-art/            # Color Art 应用
│   │   └── poker-master/         # Poker Master 应用
│   ├── components/                # 共享组件
│   │   └── AppSelector/          # 应用选择页
│   ├── router/                    # 路由配置
│   └── main.tsx                   # 主入口
├── public/                        # 静态资源
└── package.json                   # 依赖配置
```

## 🛠️ 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **路由**: React Router v6
- **动画**: Framer Motion
- **数据库**: Dexie (IndexedDB)
- **样式**: CSS Modules

## 📝 路由说明

- `/` - 应用选择页
- `/color-art/*` - Color Art 应用
- `/poker-master/*` - Poker Master 应用

## 🎯 开发说明

### 路径别名

项目配置了以下路径别名：

- `@/` - src 目录
- `@color-art/` - Color Art 应用目录
- `@poker-master/` - Poker Master 应用目录

### 代码规范

项目遵循严格的 TypeScript 和 ESLint 规范，请在提交代码前运行：

```bash
npm run lint
```

## 📄 License

MIT

## 👥 贡献

欢迎提交 Issue 和 Pull Request！
