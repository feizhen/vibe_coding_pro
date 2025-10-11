---
description: 生成 UX/UI 设计 (使用 --dir 指定参考图片目录, --idea 指定项目背景文件, --prd 可选指定已有 PRD 文件)
argument-hint: --dir <image-directory> --idea <idea-file-path> [--prd <prd-file-path>]
---

请执行以下任务:

1. 运行 Python 脚本准备完整的执行流程:
```bash
python3 .claude/scripts/prepare_ux.py $ARGUMENTS
```

2. 按照脚本输出的指令执行多步骤 UX 设计流程：
   - 步骤 1: 读取参考图片，生成项目设计系统
   - 步骤 2: 根据项目背景生成 MVP PRD
   - 步骤 3: 使用设计系统和 PRD 生成最终提示词，并保存到 documents/ux-design 目录
   - 步骤 4: 确保项目环境就绪（检测或创建 React 项目）
   - 步骤 5: 使用保存的提示词实现 UI

注意:
- 脚本会输出详细的执行步骤和需要使用的提示词
- 在生成设计系统时，需要将图片作为参考附件
- PRD 生成可能需要与用户进行交互式对话
- 最终组合的提示词会保存到 documents/ux-design 目录，便于后续复用
- UI 设计将在现有的 React 项目中实现
