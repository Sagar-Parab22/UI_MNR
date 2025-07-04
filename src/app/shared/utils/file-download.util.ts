/**
 * Utility functions for file downloads
 */

/**
 * Download a file from assets folder
 * @param assetPath - Path to the file in assets folder (e.g., 'files/template.xlsx')
 * @param filename - The filename to save as
 */
export function downloadFileFromAssets(assetPath: string, filename: string): void {
  const link = document.createElement('a');
  link.href = `assets/${assetPath}`;
  link.download = filename;
  link.target = '_blank';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download a file from a URL
 * @param url - The URL of the file to download
 * @param filename - The filename to save as
 */
export function downloadFileFromUrl(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.target = '_blank';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download a blob as a file
 * @param blob - The blob to download
 * @param filename - The filename to save as
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  
  // Cleanup
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Check if file is Excel
 * @param filename - The filename
 * @returns True if Excel file
 */
export function isExcelFile(filename: string): boolean {
  const ext = filename.split('.').pop()?.toLowerCase();
  return ['xlsx', 'xls', 'xlsm', 'xlsb'].includes(ext || '');
}

/**
 * Get file extension from filename
 * @param filename - The filename
 * @returns The file extension
 */
export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
} 