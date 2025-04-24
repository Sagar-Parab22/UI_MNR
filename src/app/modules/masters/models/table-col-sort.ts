export interface TableColumnSort {
    field: string;           // name of the property in your row object
    label: string;           // display name in the table
    isSortable?: boolean;    // whether column is sortable
    isLink?: boolean;        // whether value should be shown as hyperlink
  }