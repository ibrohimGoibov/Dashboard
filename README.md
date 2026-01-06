# React + TypeScript + Vite + Zustand

This project is a small dashboard-style application built with **React**, **TypeScript**, and **Vite**.  
It is focused on practicing **global state management with Zustand** and working with a mock backend.

The project avoids prop drilling and does not rely on Context API for global state.

---

## Tech Stack

- React
- TypeScript
- Vite
- Zustand
- Axios
- React Router DOM
- React Hook Form
- Ant Design (Modal)
- json-server

---

## Project Goal

The main purpose of this project is to practice:

- Global state management using Zustand
- Async actions inside a store
- CRUD operations with a backend
- Clean separation between UI and business logic
- Dashboard-style component architecture

---

## Features

- Fetch data from a mock backend (`db.json`)
- Add new items
- Delete items
- Edit items using a modal window
- View item details by ID
- Global state handled with Zustand

---

## Architecture Overview

- **Zustand** is the single source of global state
- Business logic (fetching, CRUD) lives inside the store
- Components are responsible only for UI
- No prop drilling
- No Context API for global state

---

## Why Zustand?

Zustand provides a simpler alternative to Redux with:

- Minimal boilerplate
- Direct access to state and actions
- Better readability for small and medium projects
- Less complexity compared to Redux Toolkit

---

## When Zustand Is Not a Good Choice

Zustand may not be suitable when:

- Complex middleware pipelines are required
- Time-travel debugging is mandatory
- The project must strictly follow Flux architecture
- Corporate standards enforce Redux Toolkit

---

## Zustand vs Context API

Zustand is a state manager.  
Context API is a data-passing mechanism.

Context API can cause unnecessary re-renders and prop drilling when misused for global state. Zustand avoids these issues by design.

---

## Running the Project

### Install dependencies
```bash
npm install
