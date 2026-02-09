# WordMaster 单词小达人

基于脑科学理论的英语单词记忆应用，专为中国小学生设计。

## 🧠 脑科学核心原理

1. **间隔重复 (Spaced Repetition)** - SM-2算法，在最佳遗忘临界点复习
2. **主动回忆 (Active Recall)** - 测试优于阅读，强化神经连接
3. **多感官学习** - 视觉+听觉+动手，三重编码记忆
4. **微学习** - 每次5-10分钟，符合儿童注意力曲线
5. **游戏化** - 积分/连击/徽章，激活多巴胺奖励系统

## 🎯 功能特性

- 📚 分级词库（小学1-6年级）
- 🎵 标准发音（美式/英式）
- 🎮 游戏化闯关模式
- 📊 学习进度追踪
- 🏆 成就系统
- ⚡ 智能复习提醒

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build
```

## 📁 项目结构

```
src/
├── assets/          # 静态资源
├── components/      # Vue组件
├── data/           # 词库数据
├── stores/         # Pinia状态管理
├── utils/          # 工具函数
│   └── sm2.js      # SM-2间隔重复算法
└── App.vue         # 主应用
```

## 🔧 技术栈

- Vue 3 + Composition API
- Pinia 状态管理
- Tailwind CSS
- Web Speech API (语音合成)
- LocalStorage (数据持久化)

## 📈 SM-2 算法

基于SuperMemo-2算法，根据用户对单词的掌握程度动态调整复习间隔：
- 熟悉度 (Ease Factor): 初始2.5，根据回答调整
- 间隔天数: 1 → 6 → 17 → ... (指数增长)
- 下次复习: 根据表现精确计算

## 📝 开源协议

MIT License
