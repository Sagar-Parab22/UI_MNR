import { Injectable } from '@angular/core';
import { BlobServiceClient } from '@azure/storage-blob';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AzureStorageService {
   sasUrl =environment.azureStorageConnectionString;
   containerName = environment.azureStorageContainerName;;

  constructor() { }

  async uploadFile(file: File): Promise<string> {
    const blobServiceClient = new BlobServiceClient(this.sasUrl);
    const containerClient = blobServiceClient.getContainerClient(this.containerName);

    const blobName = new Date().getTime() + '-' + file.name;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.uploadData(file, {
      blobHTTPHeaders: { blobContentType: file.type }
    });

    return blockBlobClient.url;
  }

  async downloadFile(blobName: string): Promise<Blob> {
    const blobServiceClient = new BlobServiceClient(this.sasUrl);
    const containerClient = blobServiceClient.getContainerClient(this.containerName);
    const blobClient = containerClient.getBlobClient(blobName);

    const downloadBlockBlobResponse = await blobClient.download();
    const blob = await downloadBlockBlobResponse.blobBody?.then(res => res as Blob);
    return blob!;
  }
}
