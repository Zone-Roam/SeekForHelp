# SeekForHelp Web - MVP Frontend

SeekForHelp 项目的 Web 版本前端原型，使用 Next.js 14 + shadcn/ui 构建。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **UI**: shadcn/ui + Tailwind CSS
- **图标**: Lucide React
- **类型**: TypeScript

## 快速开始

### 安装依赖

```bash
cd web
npm install
```

### 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
web/
├── src/
│   ├── app/              # Next.js App Router 页面
│   │   ├── page.tsx      # 首页（任务大厅）
│   │   ├── tasks/        # 附近任务页
│   │   ├── publish/      # 发布任务页
│   │   ├── wallet/       # 钱包页
│   │   ├── profile/      # 个人中心页
│   │   ├── layout.tsx    # 根布局
│   │   └── globals.css   # 全局样式
│   ├── components/       # 组件
│   │   ├── ui/          # shadcn/ui 基础组件
│   │   ├── app-shell.tsx # 应用壳（包含底部导航）
│   │   ├── bottom-nav.tsx # 底部导航栏
│   │   └── task-card.tsx # 任务卡片
│   ├── lib/
│   │   └── utils.ts     # 工具函数
│   └── types/
│       └── index.ts     # TypeScript 类型定义
├── public/             # 静态资源
└── package.json
```

## 设计规范

### 色彩系统

- **主色**: 橙色 (#F97316) - 温暖亲和
- **成功色**: 绿色 (#22C55E) - 用于收入、完成状态
- **警告色**: 橙色 (#F59E0B) - 用于待处理状态
- **危险色**: 红色 (#EF4444) - 用于支出、申诉状态

### 布局

- **移动端优先**: 最大宽度 430px（iPhone Pro Max）
- **桌面端**: 居中显示，两侧浅灰背景
- **固定 z-index**: 10 (导航), 50 (模态), 100 (提示)

### 遵循 ui-skills 规范

- 使用 Tailwind CSS 默认间距/圆角/阴影
- 仅动画 compositor 属性（transform, opacity）
- 使用 `cn` 工具合并 class
- 可访问性：aria-label、键盘导航、焦点管理

## 后期迁移到小程序

此 Web 版本设计考虑了小程序迁移：

1. **Provider 层隔离**: Auth/Location/Payment/Push 可整体替换
2. **UI 风格一致**: 底部导航、卡片布局、大按钮
3. **数据模型兼容**: 考虑了账号迁移（web_email + wechat_openid）

## 后端集成

当前使用 mock 数据。集成 Supabase 后需要：

1. 创建 Supabase 客户端
2. 替换 mock 数据为真实 API 调用
3. 添加认证状态管理
4. 实现实时任务推送（Supabase Realtime）

## License

MIT
