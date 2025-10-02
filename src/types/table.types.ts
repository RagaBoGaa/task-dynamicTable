export type SortDirection = 'asc' | 'desc' | null;
export type GroupByField = string | null;

export interface TableRow {
  id: number;
  first_name: string | null;
  last_name: string | null;
  first_name_arabic: string | null;
  last_name_arabic: string | null;
  image: string | null;
  nationality: string | null;
  country_of_origin: string | null;
  country_of_residence: string | null;
  tags: string[] | null;
  [key: string]: string | string[] | number | null;
}

export interface ColumnSchema {
  accessor_key: string;
  header: string;
  enable_sorting: boolean;
  enable_grouping: boolean;
  enable_column_filter: boolean;
  size: number;
  type?: string;
  url?: string;
}

export interface TableSchema {
  searchable_fields: Array<{ key: string; label: string }>;
  all_columns: ColumnSchema[];
  default_visibility: Array<{ key: string; label: string }>;
  default_order: Array<{ key: string; label: string }>;
  gear_options: Array<{ key: string; label: string; visible?: boolean }>;
}

export interface GroupedData {
  [key: string]: TableRow[];
}

export interface TableHeaderProps {
  groupBy: GroupByField;
  setGroupBy: (groupBy: GroupByField) => void;
  displayedRecords: number;
  totalRecords: number;
  handleExport: () => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  pageRangeStart?: number;
  pageRangeEnd?: number;
  onAddClick?: () => void;
  onFilterClick?: () => void;
}
