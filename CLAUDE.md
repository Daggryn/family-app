# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A SvelteKit household task management app for two users (you and your wife). Uses SvelteKit form actions for mutations and Prisma with SQLite for data persistence.

## Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run check        # Type-check the codebase
npm run db:push      # Push schema changes to SQLite database
npm run db:generate  # Regenerate Prisma client after schema changes
npm run db:studio    # Open Prisma Studio to browse/edit data
```

## Architecture

- **Routing**: SvelteKit file-based routing. Routes with `+page.svelte` (UI) and `+page.server.ts` (server load/actions) pairs.
- **Data Model**: Prisma schema in `prisma/schema.prisma`. Single `Task` model with title, description, dueDate, completed, and relations to User (assignedTo/createdBy).
- **Database**: SQLite via Prisma Client. The singleton instance is exported from `src/lib/prisma.ts`.
- **Form Actions**: Mutations use SvelteKit's `use:enhance` for progressive enhancement. Actions defined in `+page.server.ts`.
- **Styling**: Tailwind CSS v4 (CSS-first config with `@import 'tailwindcss'`).

## Database Setup

1. Create `.env` with `DATABASE_URL="file:./dev.db"`
2. Run `npm run db:push` to create tables
3. Run `npm run db:generate` to generate Prisma client
