#!/usr/bin/env python3
"""
UX Designer Agent Preparation Script

This script prepares a complete multi-step UX design workflow by:
1. Reading reference images from the specified directory
2. Reading the project idea/background file
3. Preparing prompts for design system generation
4. Preparing prompts for MVP PRD generation
5. Preparing the final UI implementation prompt
6. Outputting instructions for Claude to execute the workflow
"""

import argparse
import sys
from pathlib import Path
from typing import List
from datetime import datetime


# Supported image file extensions
IMAGE_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'}


def read_file(file_path: Path) -> str:
    """读取文件内容"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        print(f"错误: 文件未找到 - {file_path}", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"错误: 读取文件失败 - {e}", file=sys.stderr)
        sys.exit(1)


def find_images(directory: Path) -> List[Path]:
    """查找目录下的所有图片文件"""
    if not directory.exists():
        print(f"错误: 目录不存在 - {directory}", file=sys.stderr)
        sys.exit(1)

    if not directory.is_dir():
        print(f"错误: 路径不是目录 - {directory}", file=sys.stderr)
        sys.exit(1)

    images = []
    for file_path in directory.iterdir():
        if file_path.is_file() and file_path.suffix.lower() in IMAGE_EXTENSIONS:
            images.append(file_path)

    if not images:
        print(f"警告: 目录中未找到图片文件 - {directory}", file=sys.stderr)

    return sorted(images)


def check_react_project(base_dir: Path) -> bool:
    """检查是否存在 React 项目"""
    # 检查常见的 React 项目目录
    possible_dirs = ['my-app', 'app', 'showcase', 'demo']

    for dir_name in possible_dirs:
        project_dir = base_dir / dir_name
        package_json = project_dir / 'package.json'

        if package_json.exists():
            try:
                content = read_file(package_json)
                if 'react' in content.lower():
                    return True
            except:
                pass

    return False


def main():
    # 参数解析
    parser = argparse.ArgumentParser(
        description='准备 UX Designer agent 的多步骤执行流程'
    )
    parser.add_argument(
        '--dir',
        required=True,
        help='参考图片目录路径'
    )
    parser.add_argument(
        '--idea',
        required=True,
        help='项目背景/idea 文件路径'
    )
    parser.add_argument(
        '--prd',
        required=False,
        help='已有的 PRD 文件路径（可选，如果指定则跳过 PRD 生成步骤）'
    )

    args = parser.parse_args()

    # 确定路径
    script_dir = Path(__file__).parent.parent.parent

    # 处理图片目录路径
    image_dir = Path(args.dir)
    if not image_dir.is_absolute():
        image_dir = script_dir / image_dir

    # 处理 idea 文件路径
    idea_file = Path(args.idea)
    if not idea_file.is_absolute():
        idea_file = script_dir / idea_file

    # 处理 PRD 文件路径（如果提供）
    prd_file = None
    prd_content = None
    if args.prd:
        prd_file = Path(args.prd)
        if not prd_file.is_absolute():
            prd_file = script_dir / prd_file
        prd_content = read_file(prd_file)

    # 模板文件路径
    design_system_template = script_dir / "agent-prompts" / "ux-designer" / "design-system.md"
    app_overview_template = script_dir / "agent-prompts" / "ux-designer" / "app-overview-generator.md"
    vibe_template = script_dir / "agent-prompts" / "ux-designer" / "vibe-design-template.md"

    # 读取文件
    images = find_images(image_dir)
    idea_content = read_file(idea_file)
    design_system_prompt = read_file(design_system_template)
    app_overview_prompt = read_file(app_overview_template)
    vibe_prompt_template = read_file(vibe_template)

    # 检查项目
    has_react_project = check_react_project(script_dir)

    # 输出执行指令
    print("=" * 80)
    print("UX 设计工作流执行指令")
    print("=" * 80)
    print()

    # 步骤 1: 设计系统生成
    print("## 步骤 1: 生成项目设计系统")
    print()
    print(f"请读取以下 {len(images)} 张参考图片:")
    for img in images:
        print(f"  - {img}")
    print()
    print("然后使用 Task tool 启动一个 general-purpose subagent，使用以下提示词:")
    print()
    print("```")
    print(design_system_prompt)
    print("```")
    print()

    # 生成步骤1的输出文件路径
    dir_name = image_dir.name  # 获取目录名
    designs_dir = script_dir / "documents" / "designs"
    design_system_file = designs_dir / f"{dir_name}_design_system.md"

    print("**重要**: 完成设计系统生成后，将输出保存到:")
    print(f"  {design_system_file}")
    print()
    print("保存步骤:")
    print(f"1. 确保目录存在: mkdir -p {designs_dir}")
    print(f"2. 使用 Write tool 将生成的设计系统写入文件")
    print()
    print("同时将生成的设计系统保存为变量，用于步骤 3。")
    print()
    print("-" * 80)
    print()

    # 步骤 2: MVP PRD 生成（如果没有提供 PRD 文件）
    if not prd_content:
        print("## 步骤 2: 生成项目 MVP PRD")
        print()
        print("使用 Task tool 启动一个 general-purpose subagent，使用以下提示词:")
        print()
        print("```")
        # 替换项目背景占位符
        app_overview_complete = app_overview_prompt.replace("{项目背景}", idea_content)
        print(app_overview_complete)
        print("```")
        print()
        print("将生成的 MVP PRD 保存为变量，用于步骤 3。")
        print()
        print("-" * 80)
        print()
    else:
        print("## 步骤 2: 使用已有 PRD 文件")
        print()
        print(f"✓ 已提供 PRD 文件: {prd_file}")
        print()
        print("将跳过 PRD 生成步骤，直接使用提供的 PRD 文件内容。")
        print()
        print("-" * 80)
        print()

    # 步骤 3: 生成最终提示词
    print("## 步骤 3: 组合最终 UI 实现提示词")
    print()
    if prd_content:
        print("将步骤 1 生成的设计系统和提供的 PRD 文件组合到以下模板中:")
        print()
        print("模板文件: agent-prompts/ux-designer/vibe-design-template.md")
        print()
        print("替换规则:")
        print("  - {项目设计指南} -> 步骤 1 的设计系统输出")
        print(f"  - {{项目MVP PRD}} -> {prd_file} 的内容")
        print()
        print(f"PRD 文件内容预览（前 500 字符）:")
        print("```")
        print(prd_content[:500] + ("..." if len(prd_content) > 500 else ""))
        print("```")
        print()
    else:
        print("将步骤 1 生成的设计系统和步骤 2 生成的 MVP PRD 组合到以下模板中:")
        print()
        print("模板文件: agent-prompts/ux-designer/vibe-design-template.md")
        print()
        print("替换规则:")
        print("  - {项目设计指南} -> 步骤 1 的设计系统输出")
        print("  - {项目MVP PRD} -> 步骤 2 的 MVP PRD 输出")
        print()
    print("最终提示词模板:")
    print("```")
    print(vibe_prompt_template)
    print("```")
    print()

    # 生成输出文件路径
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    idea_basename = idea_file.stem  # 获取不带扩展名的文件名
    output_dir = script_dir / "documents" / "ux-design"
    output_file = output_dir / f"{idea_basename}_design_prompt_{timestamp}.md"

    print("**重要**: 完成替换后，将最终提示词保存到:")
    print(f"  {output_file}")
    print()
    print("保存步骤:")
    print(f"1. 确保目录存在: mkdir -p {output_dir}")
    print(f"2. 使用 Write tool 将完整的最终提示词写入文件")
    print()
    print("-" * 80)
    print()

    # 步骤 4: 项目环境检查
    print("## 步骤 4: 确保项目环境就绪")
    print()
    if has_react_project:
        print("✓ 检测到现有 React 项目")
        print()
        print("直接使用步骤 3 生成的最终提示词，在现有项目中实现 UI。")
    else:
        print("✗ 未检测到 React 项目")
        print()
        print("需要先创建项目:")
        print("```bash")
        print("npx create-react-app my-app")
        print("cd my-app")
        print("npm install -D tailwindcss postcss autoprefixer")
        print("npx tailwindcss init -p")
        print("npm install lucide-react")
        print("```")
        print()
        print("然后使用步骤 3 生成的最终提示词实现 UI。")
    print()
    print("=" * 80)


if __name__ == "__main__":
    main()
