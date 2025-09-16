# Architecture: Sports Performance Module

## Overview

This module provides a reusable, cross-platform **React Native** component for tracking sports performances.  
It includes:

- **Performance List** screen: shows all recorded performances.
- **Add/Edit Performance** form: allows users to create or update performance records.
- **Configuration-driven behavior**: enabled fields, list view fields, and sort order can be controlled via `config.ts`.
- **Validation**: form values are validated using **Zod**.
- **State management**: in-memory storage using **Redux Toolkit**.

---

## Key Components

### Screens

- **PerformanceList**

  - Displays performances in a sorted list.
  - Shows only fields enabled in the module configuration.
  - Each item is a `PerformanceItem` component.

- **PerformanceForm**
  - Driven by `performanceSchema` (Zod) for validation.
  - Renders form fields dynamically based on `enabledFields`.
  - Supports date picker, number, and text inputs.
  - Uses `FormField` for reusable input fields.

### Components

- **FormField**

  - Abstracts TextInput and DateTimePicker.
  - Integrates with React Hook Form `Controller`.
  - Handles input type and validation display.

- **PerformanceItem**

  - Renders a single performance in the list.
  - Displays enabled metrics.
  - Pressable to navigate to edit form.

- **AppButton**

  - Reusable styled button with optional props for color and position.

- **FloatingButton**
  - Prominent bottom-positioned button (FAB) for key actions, visually elevated and always above the safe area.

---

## State Management

- **Redux Toolkit**

  - Slice: `performanceSlice.ts`
    - `items`: array of Performance records.
    - `config`: default configuration object.
    - Reducers:
      - `addPerformance`
      - `updatePerformance`
  - Store is in-memory for simplicity (lost on app restart).

- **Hook: `usePerformances`**
  - Exposes `items`, `config`, `add`, and `update` to screens.
  - Abstracts Redux state access for modularity.

---

## Configuration

- `defaultConfig` contains:
  - `enabledFields`: fields visible in the form.
  - `listFields`: fields visible in the list.
  - `sortBy`: default sorting key.
- Changes require app reload in this demo version.

---

## Validation

- Form fields validated via Zod schema `performanceSchema`.
- Supported types:
  - string (title)
  - date
  - number (distance, duration, heartRate)
  - optional text (notes)

---

## Reusability

- The module is self-contained and can be imported into other React Native projects.
- Screens, components, hooks, and store logic are all inside `modules/sportsPerformance`.
- Only external dependencies: React, React Native, Redux Toolkit, React Hook Form, Zod, i18n.

---

## Notes

- All data is stored in-memory.
- No AsyncStorage or database integration in this demo.
- Translation support provided via `i18n` folder.
- UI is configurable via `defaultConfig` and reusable components.
