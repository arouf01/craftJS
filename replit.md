# Page Builder Application

## Overview

This is a React-based page builder application that allows users to create documents using generic components with a drag-and-drop visual editor. The application features a component-based architecture with Craft.js for the visual builder, shadcn/ui components for the interface, and a Node.js/Express backend with PostgreSQL database support. The app uses simple, reusable components (Header, Paragraph, Image, Link) instead of complex invoice-specific components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development and building
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Visual Editor**: Craft.js for drag-and-drop invoice component building
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Data Validation**: Zod schemas for request/response validation
- **Storage Layer**: Abstract storage interface with in-memory implementation for development

### Database Design
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Tables**:
  - `users`: User authentication and profiles
  - `invoice_templates`: Reusable invoice layouts and components
  - `invoices`: Individual invoice instances with data and customizations

### Component System
- **Generic Components**: Simple, reusable components (Header, Paragraph, Image, Link)
- **Craft.js Integration**: Each component implements UserComponent interface for drag-and-drop functionality
- **Properties Panel**: Real-time property editing with immediate visual updates
- **Template System**: Flexible document templates with customizable styling

### Export Functionality
- **PDF Generation**: Browser-based PDF export using print functionality
- **Preview System**: Modal-based document preview before export
- **Print Support**: Optimized print styles for professional document output

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Development Server**: Hot module replacement and error overlay
- **Code Organization**: Path aliases for clean imports (@/, @shared/)

## External Dependencies

### Database & Storage
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **drizzle-kit**: Database schema management and migrations

### UI & Components
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **@craftjs/core**: Visual page builder framework for component editing
- **class-variance-authority**: Utility for creating type-safe component variants
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Feather-style icon library

### Form & Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **zod**: TypeScript-first schema validation

### Data Fetching
- **@tanstack/react-query**: Powerful data synchronization for React

### Development & Build
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting in Replit
- **@replit/vite-plugin-cartographer**: Code navigation improvements

### Utilities
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Conditional className utility
- **nanoid**: URL-safe unique string ID generator