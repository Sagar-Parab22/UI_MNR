export function getFileNameFromBlobUrl(url: string): string {
    const path = url.split('?')[0]; // remove query string
    return path.substring(path.lastIndexOf('/') + 1);
  }