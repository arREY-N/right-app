@AGENTS.md

# Project: React Native App

## Tech Stack
- React Native + Expo (TypeScript)
- Jest + React Native Testing Library (RNTL)

## 🔴 CRITICAL TDD RULES
- We follow a strict Test-Driven Development (TDD) cycle.
- Before writing ANY application logic, components, or screens, you MUST write a failing test in a corresponding `.test.tsx` file.
- Do not provide implementation code until requested or until the failing test structure is established.
- Avoid using `any` in TypeScript. All component props and functions must be fully typed.
- When providing suggestions, always present multiple solutions first. Provide one that focuses on deploying quickly and one that is industry standard.
- When implementing code suggestions, never edit multiple file at once. Edit one file at a time then let the developer check it first. Once approved, proceed to the next file. When all edits are done, provide a bulleted summary of the changes made to the developer and the reason why it was done.

## Build & Test Commands
- Start Expo Dev Server: `npx expo start`
- Run Jest Test Suite: `npm test`
- Run Typecheck: `npx tsc --noEmit`