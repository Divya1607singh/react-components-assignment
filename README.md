# React Components Assignment

This project contains two reusable UI components built using **React, TypeScript, TailwindCSS, and Storybook**.

---

## 📖 Components

### 1. InputField
- Variants: `filled`, `outlined`, `ghost`
- Sizes: `sm`, `md`, `lg`
- Features: label, placeholder, helper text, error message, disabled state, invalid state
- Optional: clear button, password toggle
- Responsive & accessible (ARIA labels)

### 2. DataTable
- Display tabular data
- Sorting by columns
- Row selection (single/multiple)
- Loading state
- Empty state
- Responsive & accessible

---

## 🛠️ Tech Stack
- **React 18**
- **TypeScript**
- **TailwindCSS**
- **Storybook**
- **Jest + React Testing Library**

---

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run Storybook
npm run storybook

# Run tests
npm test
```

---

## 📂 Project Structure

```
src/
├── components/
│   └── components.tsx         # InputField & DataTable components
├── stories/
│   ├── InputField.stories.tsx # Storybook stories for InputField
│   └── DataTable.stories.tsx  # Storybook stories for DataTable
└── tests/
    ├── InputField.test.tsx    # Jest tests for InputField
    └── DataTable.test.tsx     # Jest tests for DataTable
```
