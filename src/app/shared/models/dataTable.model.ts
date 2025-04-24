export interface TableColumn {
    key: string;
    header: string;
    type?: 'text' | 'link' | 'action' | 'checkbox';
    link?: (row: any) => string; // For link type
    color?: (row: any) => string; // For text color
    width?: string;
    align?: 'left' | 'center' | 'right';
  }
  
  export interface TableAction {
    name: string;
    icon?: string;
    color?: string;
  }