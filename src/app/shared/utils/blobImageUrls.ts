export function generateBlobImageUrls(
    bPhotoValue: string,
    baseBlobUrl: string,
    containerName: string,
    sasToken: string
  ): string[] {
    if (!bPhotoValue) return [];
  
    return bPhotoValue
      .split('~')
      .filter(name => name.trim() !== '') // remove empty entries
      .map(name => `${baseBlobUrl}/${containerName}/${name}?${sasToken}`);
  }