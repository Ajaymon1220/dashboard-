# 📘 AI Accountant - Design System

> **Purpose**: Single source of truth for the "AI Accountant" dashboard.

## 🎨 1. Visual Tokens
### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#4F46E5` | Buttons, Active States, Links |
| `--color-bg-app` | `#F8FAFC` | Page background (Slate-50) |
| `--color-surface` | `#FFFFFF` | Sidebar, Cards, Table headers |
| `--color-border` | `#E2E8F0` | Dividers, Borders (Slate-200) |
| `--color-text-main` | `#0F172A` | Headings, Primary text (Slate-900) |
| `--color-text-muted`| `#64748B` | Subtitles, Table data (Slate-500) |
| `--color-danger` | `#EF4444` | Alerts, "Not Mapped" text |
| `--color-success` | `#10B981` | Success states |

### Typography
- **Font Family**: `Open Sans`, sans-serif
- **H1**: 24px, Semibold (600)
- **H2**: 18px, Semibold (600)
- **Body**: 14px, Regular (400)
- **Caption**: 12px, Regular (400)

### Layout
- **Sidebar Width**: 260px
- **Border Radius**: `md` (6px) for buttons, `lg` (10px) for cards.
- **Spacing Unit**: 4px (base).

## 🧩 2. Component Rules
- **Sidebar**: White background, border-right. Active item has Light Blue background (`#EFF6FF`) + Blue text.
- **Buttons**:
    - Primary (Solid): Blue bg, White text.
    - Secondary (Outline): White bg, Grey border, Blue text.
- **Data Table**:
    - Striped rows (optional) or simple borders.
    - Header: Uppercase, muted text, small size.
