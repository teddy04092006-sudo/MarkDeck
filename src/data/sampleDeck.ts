export const sampleDeck=`---
title: MarkDeck
theme: dark-cyber
---
# MarkDeck
Viết Markdown, trình chiếu ngay trên trình duyệt.

- Không backend, dữ liệu ở lại máy bạn
- Xuất HTML, PDF, Markdown

<!-- note: Chào mọi người, giới thiệu ngắn về dự án. -->
---
## Code
\`\`\`typescript
export const split = (md: string) =>
  md.split(/^---$/m).map((s) => s.trim())
\`\`\`
---
## Luồng biên dịch
\`\`\`mermaid
flowchart LR
  A[Markdown] --> B[Token/AST] --> C[HTML] --> D[Slide Deck]
\`\`\`
---
## So sánh
| Tiêu chí | MarkDeck | Phần mềm slide |
|---|---|---|
| Cài đặt | Không | Có |
| Quản lý bằng Git | Dễ | Khó |

Note: Nhấn mạnh khả năng dùng Git.
---
## Toán học
Inline $E=mc^2$ và dạng khối:

$$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$$
`
