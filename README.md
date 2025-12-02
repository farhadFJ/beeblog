# BeeBlog (Frontend)

A modern blogging app frontend built with **React + TypeScript + Vite**, **Tailwind + shadcn/ui**, **TanStack Router**, **TanStack Query**, **Jotai**, **Axios**, **MSW**, and **React Hook Form + Zod**.  
The goal is a clean, testable, and extensible UI with a simple **Content Review** workflow (`draft → review → published`).

---

## Table of Contents
- [Introduction](#introduction)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Development](#development)
  - [Build & Preview](#build--preview)
- [Scripts](#scripts)
- [API (Mocked via MSW)](#api-mocked-via-msw)
- [Testing & Coverage](#testing--coverage)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Contribute](#contribute)
- [License](#license)

---

## Introduction
BeeBlog is a training project to practice modern frontend development.  
It focuses on:
- solid foundations (routing, forms, state management)
- **Content Review** flow (mark for review, approve/reject, publish)
- a pleasant developer experience (MSW, tests, coverage)
- future-ready integration with real backends and CI/CD.

---

## Tech Stack
- **UI**: React 18, Tailwind CSS, shadcn/ui
- **Routing**: TanStack Router
- **State**: Jotai (global), TanStack Query (server state)
- **Forms**: React Hook Form + Zod
- **HTTP**: Axios
- **Mock API**: MSW (Mock Service Worker)
- **Build**: Vite
- **Tests**: Vitest + @testing-library/react + happy-dom (v8 coverage)

---

## Prerequisites
- **Node**: LTS **20.19.0** or **≥ 22.12.0**
- **npm** (bundled with Node)

> Note: Vite 7 and @vitejs/plugin-react require the Node versions above.

---

## Getting Started

### Installation
```bash
npm install

npm run dev         # start dev server (Vite)
npm run build       # production build
npm run preview     # preview the production build
npm run test        # run tests once (Vitest)
npm run test:watch  # run tests in watch mode
npm run coverage    # run tests with v8 coverage & thresholds