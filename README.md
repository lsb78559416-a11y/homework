# QQ宠物桌面版

一个基于 Electron 的 QQ宠物桌面应用程序。

## 项目结构

```
qqpet-desktop/
├── main.js          # Electron 主进程
├── index.html       # 应用界面
├── package.json     # 项目配置
├── icons/           # 图标目录
└── README.md        # 说明文档
```

## 功能特性

- 🐧 悬浮宠物窗口（透明背景）
- 🖱️ 鼠标拖拽移动宠物
- 🍖 喂食、🛁 洗澡、🎮 玩耍、💤 睡觉
- 🛒 商店购买物品
- 🎒 背包使用道具
- 🏆 成就系统
- 📊 升级奖励
- 💬 宠物对话气泡
- 📁 数据本地保存

## 开发环境

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm start
```

### 打包成 EXE

```bash
npm run dist
```

打包后会在 `dist` 目录生成安装程序。

## 图标说明

请将图标文件 `icon.ico` 放入 `icons/` 目录。

你可以使用在线工具将图片转换为 ICO 格式，推荐尺寸：256x256。

## 注意事项

- 需要 Node.js 环境（推荐 LTS 版本）
- 首次运行需要安装依赖
- 数据保存在浏览器 localStorage 中

## 技术栈

- Electron 28.x
- HTML5 + CSS3 + JavaScript
- electron-builder（打包工具）
