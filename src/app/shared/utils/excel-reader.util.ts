import * as XLSX from 'xlsx';

export function parseExcelFile(
  file: File,
  expectedColumns: string[],
  onSuccess: (data: any[]) => void,
  onError: (errorMsg: string) => void
): void {
  const fileName = file.name.toLowerCase();
  const isXlsx = fileName.endsWith('.xlsx') || fileName.endsWith('.xls');

  if (!isXlsx) {
    onError('Only .xlsx or .xls files are allowed.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e: ProgressEvent<FileReader>) => {
    try {
      const arrayBuffer = e.target?.result as ArrayBuffer;

      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      if (data.length === 0) {
        onError('Excel file is empty');
        return;
      }

      const headerRow = data[0] as string[];
      const allColumnsPresent = expectedColumns.every(col => headerRow.includes(col));

      if (!allColumnsPresent) {
        onError(`Missing columns. Required: ${expectedColumns.join(', ')}`);
        return;
      }

      const records = XLSX.utils.sheet_to_json(worksheet); // includes headers
      onSuccess(records);
    } catch (err) {
      onError('Failed to read Excel file');
    }
  };

  reader.onerror = () => onError('Failed to read the file.');
  reader.readAsArrayBuffer(file); // ✅ Replaces deprecated API
}
