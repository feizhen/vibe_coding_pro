# Claude Code 自定义配置

## Slash Commands

### `/pm` - 产品规格文档生成器

使用 product-manager 提示词模板和指定的 idea 文件,启动 subagent 协助生成完整的产品规格文档。

**使用方法:**

```bash
/pm --file <idea-file-path>
```

**示例:**

```bash
/pm --file ideas/my-app-idea.md
```

**参数说明:**
- `--file`: 必需参数,指定包含产品创意的 markdown 文件路径(相对于项目根目录)

**工作流程:**
1. Python 脚本读取 idea 文件和提示词模板
2. 将 idea 内容替换到模板的 `{这里填入项目背景}` 占位符
3. 生成完整提示词并启动 general-purpose subagent
4. Subagent 与用户交互,逐步完善产品规格文档
5. 最终文档保存到 `/documents/` 目录

**文件结构:**
```
.claude/
├── commands/
│   └── pm.md              # Slash command 定义
├── scripts/
│   └── prepare_pm.py      # Python 处理脚本
└── README.md              # 本文件

agent-prompts/
└── product-manager.md     # 提示词模板

ideas/
└── *.md                   # 产品创意文件
```

**测试:**

项目中包含一个测试文件 `ideas/test-idea.md`,可以用来验证功能:

```bash
/pm --file ideas/test-idea.md
```
