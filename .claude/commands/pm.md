---
description: 生成产品规格文档 (使用 --file 指定 idea 文件，可用 @ 引用参考文档)
argument-hint: --file <idea-file-path> [@reference-docs...]
---

请执行以下任务:

1. 运行 Python 脚本准备完整的 product-manager 提示词:
```bash
python3 .claude/scripts/prepare_pm.py $ARGUMENTS
```

2. 使用脚本输出的完整提示词,通过 Task tool 启动一个通用 subagent (subagent_type: "general-purpose"),让该 agent 按照提示词的要求与用户交互,完成产品规格文档的编写。

注意:
- 将脚本的完整输出作为 subagent 的 prompt 参数
- 如果用户通过 @ 引用了参考文档（如已有的 PRD），请在 subagent prompt 中明确说明可以参考这些文档的结构和内容
- subagent 需要能够与用户进行多轮对话来完善产品规格
- 最终文档应保存到 /documents/prds/ 目录
