# 地理学习APP

七年级上册人教版地理学习应用，帮助学生系统化学习地理知识。

## 功能特性

| 功能 | 说明 |
|------|------|
| 知识学习 | 按章节浏览知识点，支持收藏和标记已学 |
| 知识测验 | 284道选择题，支持按章节筛选，自动记录错题 |
| 错题复习 | 错题集管理，支持重新练习和清空 |
| 记忆卡片 | 将知识点拆分为翻转卡片，支持随机打乱 |
| 交互地图 | SVG世界地图，学习/测试模式识别七大洲四大洋 |
| 图表展示 | 气温、降水、气候类型、地形海拔可视化 |
| 对比学习 | 6组知识对比表格，辅助理解地理概念 |
| 学习统计 | 进度追踪、连续学习天数、章节完成度 |
| 学习打卡 | 连续学习天数记录，激励持续学习 |

## 技术栈

- **框架**: Vue 3 + Vite
- **状态管理**: Pinia
- **路由**: Vue Router 4 (Hash 模式)
- **样式**: Tailwind CSS 3
- **数据**: 本地 JSON 文件，学习进度存储在 localStorage

## 项目结构

```
geography-app/
├── public/
│   └── data/
│       └── textbook.json          # 课程数据（知识点、测验题、对比表）
├── src/
│   ├── components/
│   │   ├── ChartDisplay.vue       # 图表组件
│   │   ├── CompareTable.vue       # 对比表格组件
│   │   ├── FlashCard.vue          # 翻转卡片组件
│   │   ├── MapInteractive.vue     # 交互地图组件
│   │   ├── NavBar.vue             # 底部导航栏
│   │   └── QuizQuestion.vue       # 测验题目组件
│   ├── views/
│   │   ├── HomeView.vue           # 首页
│   │   ├── LearnView.vue          # 知识学习页
│   │   ├── QuizView.vue           # 测验页
│   │   ├── ReviewView.vue         # 错题复习页
│   │   ├── FlashcardView.vue      # 记忆卡片页
│   │   ├── MapView.vue            # 地图页
│   │   ├── ChartView.vue          # 图表页
│   │   ├── CompareView.vue        # 对比学习页
│   │   └── StatsView.vue          # 统计页
│   ├── stores/
│   │   ├── app.js                 # 应用数据 store
│   │   ├── progress.js            # 学习进度 store
│   │   └── streak.js              # 连续学习 store
│   ├── router/index.js            # 路由配置
│   ├── styles/main.css            # 全局样式
│   ├── App.vue                    # 根组件
│   └── main.js                    # 入口文件
├── vercel.json                    # Vercel 部署配置
├── vite.config.js                 # Vite 配置
├── tailwind.config.js             # Tailwind 配置
└── package.json
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 部署

### Vercel

项目已配置 `vercel.json`，支持 SPA 路由：

```bash
vercel --prod
```

### 其他平台

构建产物输出到 `dist/` 目录，可部署到任何静态托管服务。需确保配置 SPA 回退（将所有路由重定向到 `index.html`）。

## 数据说明

- `textbook.json` 包含 4 个章节、50 个知识点、284 道测验题、6 组对比数据
- 学习进度通过 localStorage 持久化，存储在浏览器本地
- 数据键名：`geo_learned`（已学）、`geo_quiz`（测验记录）、`geo_wrong`（错题）、`geo_favorites`（收藏）、`geo_streak`（连续学习）

## License

MIT
