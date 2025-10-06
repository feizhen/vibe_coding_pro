#!/usr/bin/env python3
"""
Product Manager Agent Prompt Preparation Script

This script prepares a complete prompt for the product-manager subagent by:
1. Reading the idea file specified via --file argument
2. Reading the product-manager prompt template
3. Replacing {这里填入项目背景} with the idea content
4. Outputting the complete prompt for Claude to use with Task tool
"""

import argparse
import sys
from pathlib import Path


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


def replace_placeholder(template: str, idea_content: str, placeholder: str = "{这里填入项目背景}") -> str:
    """替换模板中的占位符"""
    if placeholder not in template:
        print(f"警告: 模板中未找到占位符 '{placeholder}'", file=sys.stderr)
    return template.replace(placeholder, idea_content)


def main():
    # 参数解析
    parser = argparse.ArgumentParser(
        description='准备 product-manager agent 的完整提示词'
    )
    parser.add_argument(
        '--file',
        required=True,
        help='idea 文件路径'
    )

    args = parser.parse_args()

    # 确定路径
    script_dir = Path(__file__).parent.parent.parent
    idea_file = Path(args.file)

    # 如果是相对路径，相对于项目根目录解析
    if not idea_file.is_absolute():
        idea_file = script_dir / idea_file

    template_file = script_dir / "agent-prompts" / "product-manager.md"

    # 读取文件
    idea_content = read_file(idea_file)
    template_content = read_file(template_file)

    # 替换占位符
    complete_prompt = replace_placeholder(template_content, idea_content)

    # 输出完整提示词
    print(complete_prompt)


if __name__ == "__main__":
    main()
