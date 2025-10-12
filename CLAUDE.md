# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 语言要求

用英文思考,用中文表达

## 项目概述

这是一个 AI 驱动的产品设计工作流系统，通过 Claude Code 的自定义斜杠命令，将产品创意快速转化为产品规格文档（PRD）和 UI 设计实现。

## 核心工作流

### 1. 产品管理工作流 (`/pm`)

将产品创意转化为详细的 PRD 文档。

**使用方式:**
```bash
/pm --file ideas/your-idea.md [@reference-docs...]
```

**工作原理:**
1. Python 脚本 `.claude/scripts/prepare_pm.py` 读取 idea 文件
2. 将 idea 内容注入到 `agent-prompts/product-manager.md` 模板的 `{这里填入项目背景}` 占位符
3. 使用完整提示词启动 general-purpose subagent
4. Subagent 通过多轮对话与用户交互，澄清需求并生成 PRD
5. 最终文档保存到 `documents/prds/` 目录

### 2. UX 设计工作流 (`/ux`)

从参考图片生成设计系统并实现完整 UI。

**使用方式:**
```bash
/ux --dir images/your-app --idea ideas/your-idea.md [--prd documents/prds/your-prd.md]
```

**多步骤执行流程:**
1. **设计系统生成**: 读取参考图片，通过 subagent 提取设计模式，保存到 `documents/designs/{dir-name}_design_system.md`
2. **PRD 生成**: 如果未提供 `--prd`，基于 idea 文件生成 MVP PRD；否则使用已有 PRD
3. **组合最终提示词**: 将设计系统 + PRD 注入到 `agent-prompts/ux-designer/vibe-design-template.md`，保存到 `documents/ux-design/{idea-name}_design_prompt_{timestamp}.md`
4. **项目环境检查**: 确保 React 项目存在（`my-app/` 目录）
5. **UI 实现**: 使用最终提示词在 React 项目中实现界面

**输出要求:**
- Feature 纵向排列，每个 Feature 的多个设计方案横向排列
- 移动端设计 3 个方案，Web 端设计 2 个方案
- 每个页面作为独立组件放在 `[方案名称]/pages/[页面名称].jsx`

## 项目结构

```
.
├── .claude/
│   ├── commands/          # 斜杠命令定义
│   │   ├── pm.md         # /pm 命令：生成 PRD
│   │   └── ux.md         # /ux 命令：生成 UI 设计
│   └── scripts/          # 执行脚本
│       ├── prepare_pm.py # PM 工作流脚本
│       └── prepare_ux.py # UX 工作流脚本
├── agent-prompts/        # Agent 提示词模板
│   ├── product-manager.md
│   └── ux-designer/
│       ├── design-system.md           # 设计系统提取模板
│       ├── app-overview-generator.md  # PRD 生成模板
│       └── vibe-design-template.md    # UI 实现模板
├── documents/
│   ├── designs/          # 生成的设计系统
│   ├── prds/             # 生成的 PRD 文档
│   └── ux-design/        # 最终 UI 提示词
├── ideas/                # 产品创意输入文件
├── images/               # 参考图片（按应用名分目录）
└── my-app/              # React 展示应用
    ├── src/
    │   ├── App.js                      # 应用入口
    │   └── GoalAchievementShowcase.js  # UI 展示组件
    └── package.json
```

## React 应用开发

### 启动开发服务器
```bash
cd my-app
npm start
```
开发服务器运行在 http://localhost:3000

### 构建生产版本
```bash
cd my-app
npm run build
```

### 运行测试
```bash
cd my-app
npm test
```

### 技术栈
- React 19.2.0
- Tailwind CSS 3.4.18
- Lucide React 0.545.0 (图标库)

## 重要约定

### 文件命名
- **Ideas**: `ideas/{descriptive-name}.md`
- **PRDs**: `documents/prds/{number}-prd-{name}.md` (编号递增)
- **设计系统**: `documents/designs/{source-app-name}_design_system.md`
- **UI 提示词**: `documents/ux-design/{idea-name}_design_prompt_{timestamp}.md`

### 占位符约定
- `{这里填入项目背景}` - 在 `product-manager.md` 中，由 idea 文件内容替换
- `{项目背景}` - 在 `app-overview-generator.md` 中，由 idea 文件内容替换
- `{项目设计指南}` - 在 `vibe-design-template.md` 中，由设计系统替换
- `{项目MVP PRD}` - 在 `vibe-design-template.md` 中，由 PRD 内容替换

### Python 脚本行为
- 所有相对路径都相对于项目根目录解析
- 脚本输出到 stdout，供 Claude Code 直接使用
- 错误信息输出到 stderr

## 工作流集成

1. **创建 idea 文件** → 2. **运行 /pm** → 3. **生成 PRD** → 4. **收集参考图片** → 5. **运行 /ux** → 6. **实现 UI**

在步骤 5 中可以使用 `--prd` 参数引用步骤 3 生成的 PRD，跳过 PRD 生成步骤。

## Agent 使用策略

- **Product Manager Agent**: 通过苏格拉底式提问引导用户深化思考，而非直接给答案
- **UX Designer Agents**:
  - 第一个 agent 专注于设计模式提取
  - 第二个 agent（如果需要）负责 PRD 生成
  - 最终由主 Claude Code 实例组合提示词并实现 UI
