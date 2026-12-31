# MarkDeck
Markdown to slides, 100% in your browser. / Soạn Markdown, trình chiếu, xuất file ngay trên trình duyệt.

## Features / Tính năng
- Live 16:9 preview, thumbnails / Xem trước trực tiếp, dải thu nhỏ
- highlight.js, Mermaid, KaTeX (MathML), 5 themes / 5 giao diện
- Presenter mode: timer, notes (N) / Trình chiếu có đồng hồ, ghi chú
- Export offline HTML, PDF, `.md`; autosave / Xuất file, tự lưu nháp

```mermaid
flowchart LR
  M[Markdown] --> P[slideParser] --> A[markdown-it tokens / AST] --> R[HTML + Mermaid + MathML] --> S[Slide Deck]
```

## Run / Chạy
```bash
npm install && npm run dev
```
Deploy: import the repo into Vercel. / Đưa repo lên Vercel là xong.
