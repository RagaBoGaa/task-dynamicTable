# DynamicTable

A powerful, schema-driven, reusable React table component built with TypeScript, React, and Tailwind CSS. This project demonstrates how to create a fully-featured data table that can be configured entirely through a JSON schema without code changes.

## 🎯 Overview

DynamicTable is a production-ready table component that adapts its behavior, columns, and features based on a JSON schema configuration. Instead of hardcoding table logic for each use case, simply provide your data and schema, and the table automatically renders with all the appropriate features.

## ✨ Key Features

### Schema-Driven Architecture

- **Zero Code Changes**: Modify table behavior through JSON schema only
- **Column Configuration**: Define columns, headers, sorting, grouping, and filtering through schema
- **Default Visibility**: Control which columns are visible by default
- **Custom Column Order**: Specify the order of columns in the table
- **Searchable Fields**: Configure which fields are searchable

### Core Table Functionality

- ✅ **Sorting**: Click column headers to sort (configurable per column)
- ✅ **Grouping**: Group rows by any groupable column
- ✅ **Searching**: Real-time search across configured searchable fields
- ✅ **Filtering**: Advanced filtering with dialog interface
- ✅ **Column Visibility**: Show/hide columns dynamically
- ✅ **Row Selection**: Select individual rows or all rows
- ✅ **Export**: Export table data to CSV
- ✅ **Custom Cell Types**: Support for images and other custom cell types
- ✅ **Responsive Design**: Mobile-friendly with adaptive layouts

### User Experience

- Collapsible grouped rows with expand/collapse functionality
- Empty state handling when no results match search
- Records counter showing displayed vs. total records
- Smooth animations and transitions
- Keyboard accessible

## 🏗️ Architecture

### Project Structure

```
src/
├── components/
│   ├── DynamicTable.tsx          # Main table component
│   ├── Table/
│   │   ├── ColumnHeader.tsx       # Column header with sorting
│   │   ├── EmptyState.tsx         # No results state
│   │   ├── FilterDialog.tsx       # Advanced filtering dialog
│   │   ├── GroupHeader.tsx        # Grouped row headers
│   │   ├── TableBody.tsx          # Table body wrapper
│   │   ├── TableCell.tsx          # Individual cell renderer
│   │   ├── TableHeader.tsx        # Table header wrapper
│   │   ├── TableRow.tsx           # Table row component
│   │   ├── TableToolbar.tsx       # Toolbar with actions
│   │   └── ...                    # Other table components
│   └── ui/                        # Shadcn UI components
├── hooks/
│   ├── useTableColumns.ts         # Column visibility logic
│   ├── useTableGrouping.ts        # Grouping logic
│   ├── useTableSearch.ts          # Search logic
│   ├── useTableSelection.ts       # Row selection logic
│   └── useTableSort.ts            # Sorting logic
├── types/
│   └── table.types.ts             # TypeScript definitions
├── utils/
│   └── tableUtils.ts              # Utility functions (CSV export, etc.)
└── data/
    ├── data.json                  # Sample data
    └── table_schema.json          # Table configuration schema
```

### Component Hierarchy

```
DynamicTable (Main Component)
├── TableFiltersAndPagination
│   ├── SearchBar
│   ├── RecordsCounter
│   └── ViewControls
├── FilterDialog
├── TableMainWrapper
    └── Table
        ├── TableHeader
        │   ├── Checkbox (Select All)
        │   ├── ColumnHeader (for each visible column)
        │   └── TableToolbar
        └── TableBody
            └── For each group:
                ├── GroupHeader (if grouped)
                └── TableRow (for each row)
                    ├── Checkbox (Select Row)
                    └── TableCell (for each column)
```

## 📋 Schema Configuration

The table's behavior is entirely controlled by `table_schema.json`:

## 🛠️ Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **Lucide React** - Icon library
- **Shadcn UI** - Pre-built component patterns

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd DynamicTable
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```
