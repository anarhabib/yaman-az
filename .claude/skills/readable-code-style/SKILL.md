---
name: readable-code-style
description: Use whenever writing, editing or refactoring JavaScript or TypeScript code. Enforces readable spacing, short functions, and small files so code is never cramped or hundreds of lines long.
---

# Readable Code Style (JavaScript / TypeScript)

Follow these rules every time you write or change code.

## Spacing and layout
- Put one blank line between every function, class, and method.
- Put a blank line between logical blocks inside a function: setup, logic, return.
- Put imports at the top, then one blank line, then the code.
- Put a blank line before every return statement, unless it is the only line in the block.
- Never write dense, cramped code. When in doubt, add the blank line.

## Naming and clarity
- Use clear, full names. No one-letter variables except loop counters.
- Use early returns instead of deep nesting. Maximum 3 levels of nesting.
- Add a short comment only where the reason is not obvious.
- In TypeScript, use strict types and avoid `any`.

## Size limits
- A function must stay under 30 lines. If it grows, split it into smaller functions.
- A file must stay under 200 lines. If it grows, split it into modules.
- One responsibility per file.
- Never write one huge file. Plan the file structure first, then create small files one at a time.

## Structure
- `src/` for source code
- `src/utils/` for helpers
- `src/types/` for TypeScript types
- Name files by what they do, for example `user-service.ts`.

## Tooling
- Format with Prettier and lint with ESLint.
- After writing code, run `npm run format` and `npm run lint`, then fix every error before finishing.
- If the project has no Prettier or ESLint config yet, set them up first:
  - `.prettierrc`: semi true, singleQuote true, tabWidth 2, printWidth 80, trailingComma "all"
  - ESLint rules: `max-lines` 200, `max-lines-per-function` 30 (skip blank lines and comments), and `padding-line-between-statements` requiring a blank line around functions and before return.

## Before finishing any task
1. Check that no file is over 200 lines and no function is over 30 lines.
2. Check that there are blank lines between functions and logical blocks.
3. Run the formatter and linter.
