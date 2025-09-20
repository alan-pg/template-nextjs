# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a SaaS template project built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4. The project is intended to be the foundation for a comprehensive SaaS application with authentication, role-based permissions, and a dashboard interface.

## Development Commands

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production bundle with Turbopack
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Architecture

### Core Technology Stack
- **Framework**: Next.js 15 with App Router
- **Runtime**: React 19
- **Styling**: Tailwind CSS 4 with PostCSS
- **Type Safety**: TypeScript with strict mode
- **Linting**: ESLint with Next.js recommended configs

### Key Configuration
- **Path Aliases**: `@/*` maps to `./src/*` for cleaner imports
- **TypeScript**: Strict mode enabled with Next.js plugin
- **Build Tool**: Turbopack for faster development and builds

### Planned Features (based on docs/base.md)
The application is designed to include:
- JWT-based authentication with HttpOnly cookies
- Role-based permission system with granular access control
- Protected routes and menu visibility based on user permissions
- Sidebar navigation with expandable submenus
- Integration with Shadcn/UI, Radix UI, and Framer Motion
- Route structure: `/login` (public), `/dashboard` (protected), `/dashboard/reports/daily` (nested protected)

### Current State
The project is bootstrapped with create-next-app and contains the default Next.js template. The actual SaaS features described in the requirements are not yet implemented.

## Development Notes

- Uses Geist font family (Geist Sans and Geist Mono)
- Configured for both light and dark mode support
- ESLint ignores common build directories (.next, out, build)
- No custom Next.js configuration currently applied