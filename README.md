# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

https://roadmap.sh/projects/flash-cards

  How to Run

  1. Development server:
  npm install
  npm run dev
  1. Then visit http://localhost:5173
  2. Production build:
  npm run build
  2. Output will be in the dist/ directory

  Design Notes

  - Used React hooks (useState) for state management
  - Implemented CSS flip animation for card flipping
  - Responsive design that works on mobile and desktop
  - Clean, modern UI with blue color scheme
  - Disabled navigation buttons at boundaries (first/last card)
  - Reset button returns to first card

  The app is ready to use - users can click on any flashcard to flip it, use navigation buttons to move through the deck, and track their progress with the progress bar.
  All JavaScript concepts covered in the flashcards are fundamental to the language.

