// import { Injectable } from "@angular/core";
// import {
//   BlobServiceClient,
//   ContainerClient,
//   BlockBlobClient,
//   BlobDownloadResponseParsed,
//   BlobGetPropertiesResponse,
//   ContainerGetPropertiesResponse,
//   ContainerItem,
//   ContainerGetAccessPolicyResponse,
//   BlobSASPermissions,
//   BlobSASSignatureValues,
//   StorageSharedKeyCredential,
//   generateBlobSASQueryParameters,
// } from "@azure/storage-blob";
// import { Observable, from, throwError, of, forkJoin } from "rxjs";
// import { map, catchError, switchMap } from "rxjs/operators";
// import { environment } from "../../../environment/environment";
// // import { environment } from "srcenvironmentenvironment.ts"; // Adjust path as needed

// // Define interfaces for better type safety
// export interface BlobItem {
//   name: string;
//   size?: number; // In bytes
//   url: string;
//   lastModified?: Date;
//   contentType?: string;
//   etag?: string;
//   // Add other properties if needed for specific use cases
//   metadata?: { [key: string]: string };
//   tags?: { [key: string]: string };
//   snapshot?: string; // For blob snapshots
// }

// @Injectable({
//   providedIn: "root",
// })
// export class BlobStorageService {
//   private blobServiceClient: BlobServiceClient;
//   private containerClient: ContainerClient;
//   private containerName: string;
//   private accountName: string;
//   private accountKey: string;



//   constructor() {
//     // In a production environment, you would likely fetch a SAS token from your backend
//     // and use BlobServiceClient.fromConnectionString or new BlobServiceClient(urlWithSas)
//     // For this example, we'll use the connection string directly (for dev/demo purposes only)
//     if (!environment.azureStorageConnectionString) {
//       console.warn(
//         "Azure Storage Connection String is not configured in environment.ts. Blob Storage operations will not work."
//       );
//       // It's crucial to handle this gracefully in a real app, perhaps by disabling functionality
//       // or showing a clear error message to the developer.
//       return;
//     }

//     // Parse account name and key from connection string for SAS token generation
//     const connectionStringParts =
//       environment.azureStorageConnectionString.split(";");
//     this.accountName =
//       connectionStringParts
//         .find((part) => part.startsWith("AccountName="))
//         ?.split("=")[1] || "";
//     this.accountKey =
//       connectionStringParts
//         .find((part) => part.startsWith("AccountKey="))
//         ?.split("=")[1] || "";

//     // Initialize BlobServiceClient and ContainerClient using the connection string.
//     // This setup is for demonstration; in production, consider more secure authentication.
//     this.blobServiceClient = BlobServiceClient.fromConnectionString(
//       environment.azureStorageConnectionString
//     );
//     this.containerName = environment.azureStorageContainerName;
//     this.containerClient = this.blobServiceClient.getContainerClient(
//       this.containerName
//     );

//     // Ensure the container exists when the service is initialized.
//     // This is an asynchronous operation, and its success/failure is logged.
//     this.createContainerIfNotExists().subscribe({
//       next: () => console.log(`Container '${this.containerName}' ready.`),
//       error: (error) =>
//         console.error(
//           `Error ensuring container '${this.containerName}' exists:`,
//           error
//         ),
//     });
//   }

//   /**
//    * Ensures the blob container exists. Creates it if it doesn't.
//    * This is a private helper method, typically called during service initialization.
//    * @private
//    * @returns An Observable that completes when the container is ready.
//    */
//   private createContainerIfNotExists(): Observable<void> {
//     return from(this.containerClient.createIfNotExists()).pipe(
//       map(() => void 0), // Map to void since we just care about completion
//       catchError((error) => {
//         console.error("Error creating container:", error);
//         return throwError(
//           () => new Error(`Failed to ensure container exists: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Gets a reference to a specific block blob client.
//    * @param blobName The name of the blob.
//    * @returns A BlockBlobClient instance.
//    */
//   private getBlockBlobClient(blobName: string): BlockBlobClient {
//     return this.containerClient.getBlockBlobClient(blobName);
//   }

//   /**
//    * Asynchronously uploads a single file to Azure Blob Storage.
//    * This method uses `uploadBrowserData` which is optimized for browser environments.
//    * @param file The File object to upload.
//    * @param blobName Optional: The desired name for the blob in storage. If not provided, uses file.name.
//    * @returns An Observable that emits the BlobItem on successful upload, or an error.
//    */
 
  
//   uploadFile(file: File, blobName?: string): Observable<BlobItem> {
//     debugger;
//     const finalBlobName = blobName || file.name;
//     const blockBlobClient = this.getBlockBlobClient(finalBlobName);
  
//     return from(file.arrayBuffer()).pipe(
//       switchMap((arrayBuffer) =>
//         from(
//           blockBlobClient.uploadData(arrayBuffer, {
//             blobHTTPHeaders: { blobContentType: file.type }
//           })
//         )
//       ),
//       switchMap(() => this.getBlobProperties(finalBlobName)),
//       map((properties: BlobGetPropertiesResponse | null) => ({
//         name: finalBlobName,
//         size: file.size,
//         url: blockBlobClient.url,
//         lastModified: properties?.lastModified,
//         contentType: properties?.contentType,
//         etag: properties?.etag,
//         metadata: properties?.metadata,
//       })),
//       catchError((error) => {
//         console.error(`Error uploading file '${finalBlobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to upload file: ${error.message}`)
//         );
//       })
//     );
//   }
  

//   /**
//    * Asynchronously uploads multiple files to Azure Blob Storage.
//    * This method uses `forkJoin` to upload all files concurrently and waits for all of them to complete.
//    * @param files An array of File objects to upload.
//    * @returns An Observable that emits an array of BlobItem for all successfully uploaded files, or an error.
//    */
//   uploadMultipleFiles(files: File[]): Observable<BlobItem[]> {
//     if (!files || files.length === 0) {
//       return of([]); // Return an empty array if no files are provided.
//     }

//     // Create an array of Observables, one for each file upload.
//     const uploadObservables: Observable<BlobItem>[] = files.map((file) =>
//       this.uploadFile(file).pipe(
//         catchError((error) => {
//           // Log individual file upload errors but allow the forkJoin to continue for other files.
//           // You might want to collect these errors and return them in a more structured way.
//           console.error(
//             `Failed to upload individual file '${file.name}':`,
//             error
//           );
//           return of(null as any); // Return null or a specific error object for failed uploads
//         })
//       )
//     );

//     // `forkJoin` waits for all provided Observables to complete and then emits their results as an array.
//     return forkJoin(uploadObservables).pipe(
//       map((results) => results.filter((item) => item !== null)), // Filter out nulls from failed uploads
//       catchError((error) => {
//         console.error("Error uploading multiple files:", error);
//         return throwError(
//           () => new Error(`Failed to upload multiple files: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously uploads text content as a blob.
//    * @param blobName The desired name for the blob in storage.
//    * @param content The text content to upload.
//    * @param contentType Optional: The content type of the blob (e.g., 'text/plain', 'application/json').
//    * @returns An Observable that emits the BlobItem on successful upload, or an error.
//    */
//   uploadText(
//     blobName: string,
//     content: string,
//     contentType: string = "text/plain"
//   ): Observable<BlobItem> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);

//     return from(
//       blockBlobClient.upload(content, content.length, {
//         blobHTTPHeaders: { blobContentType: contentType },
//       })
//     ).pipe(
//       switchMap(() => this.getBlobProperties(blobName)),
//       map((properties: BlobGetPropertiesResponse | null) => ({
//         name: blobName,
//         size: content.length,
//         url: blockBlobClient.url,
//         lastModified: properties?.lastModified,
//         contentType: properties?.contentType,
//         etag: properties?.etag,
//         metadata: properties?.metadata,
//       })),
//       catchError((error) => {
//         console.error(`Error uploading text blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to upload text blob: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously downloads a blob as a Blob object (suitable for client-side use, e.g., displaying images).
//    * @param blobName The name of the blob to download.
//    * @returns An Observable that emits the Blob object, or an error.
//    */
//   downloadBlob(blobName: string): Observable<Blob> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);

//     return from(blockBlobClient.download()).pipe(
//       switchMap((downloadResponse: BlobDownloadResponseParsed) => {
//         if (!downloadResponse.blobBody) {
//           return throwError(
//             () => new Error(`Blob body is empty for '${blobName}'.`)
//           );
//         }
//         return from(downloadResponse.blobBody); // Convert Promise<Blob> to Observable<Blob>
//       }),
//       catchError((error) => {
//         console.error(`Error downloading blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to download blob: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously downloads a blob as a string.
//    * This is useful for text-based files like JSON, TXT, etc.
//    * @param blobName The name of the blob to download.
//    * @returns An Observable that emits the string content, or an error.
//    */
//   downloadText(blobName: string): Observable<string> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);

//     return from(blockBlobClient.download()).pipe(
//       switchMap(async (downloadResponse: BlobDownloadResponseParsed) => {
//         if (!downloadResponse.readableStreamBody) {
//           throw new Error(`Readable stream body is empty for '${blobName}'.`);
//         }
//         // Read the stream to a buffer and then convert to string.
//         const chunks: Buffer[] = [];
//         for await (const chunk of downloadResponse.readableStreamBody as any) {
//           // Type assertion for browser compatibility
//           chunks.push(chunk);
//         }
//         return Buffer.concat(chunks).toString();
//       }),
//       catchError((error) => {
//         console.error(`Error downloading text from blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to download text: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously deletes a blob from storage.
//    * @param blobName The name of the blob to delete.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   deleteBlob(blobName: string): Observable<void> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.delete()).pipe(
//       map(() => void 0), // Map to void since we just care about completion
//       catchError((error) => {
//         console.error(`Error deleting blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to delete blob: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously lists blobs in the configured container.
//    * @param prefix Optional: A prefix to filter blobs (e.g., 'images/' to list blobs in a virtual directory).
//    * @returns An Observable that emits an array of BlobItem.
//    */
//   listBlobs(prefix?: string): Observable<BlobItem[]> {
//     const blobs: BlobItem[] = [];
//     return from(this.containerClient.listBlobsFlat({ prefix })).pipe(
//       switchMap(async (blobItems: any) => {
//         // Iterate through blob items and fetch their properties for a complete BlobItem.
//         for await (const blob of blobItems) {
//           const blockBlobClient = this.getBlockBlobClient(blob.name);
//           try {
//             const properties = await blockBlobClient.getProperties();
//             blobs.push({
//               name: blob.name,
//               size: blob.properties.contentLength,
//               url: blockBlobClient.url,
//               lastModified: properties.lastModified,
//               contentType: properties.contentType,
//               etag: properties.etag,
//               metadata: properties.metadata,
//               tags: blob.tags, // Include tags if available from listBlobsFlat
//             });
//           } catch (propError) {
//             console.warn(
//               `Could not get properties for blob '${blob.name}':`,
//               propError
//             );
//             // Push basic info even if properties fail
//             blobs.push({
//               name: blob.name,
//               size: blob.properties.contentLength,
//               url: blockBlobClient.url,
//               tags: blob.tags,
//             });
//           }
//         }
//         return blobs;
//       }),
//       catchError((error) => {
//         console.error("Error listing blobs:", error);
//         return throwError(
//           () => new Error(`Failed to list blobs: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously gets properties of a specific blob.
//    * @param blobName The name of the blob.
//    * @returns An Observable that emits BlobGetPropertiesResponse, or null if not found/error.
//    */
//   getBlobProperties(
//     blobName: string
//   ): Observable<BlobGetPropertiesResponse | null> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.getProperties()).pipe(
//       catchError((error) => {
//         if (error.statusCode === 404) {
//           console.warn(`Blob '${blobName}' not found.`);
//           return of(null); // Return null if the blob is not found
//         }
//         console.error(
//           `Error getting properties for blob '${blobName}':`,
//           error
//         );
//         return throwError(
//           () => new Error(`Failed to get blob properties: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Generates a public URL for a blob.
//    * IMPORTANT: This assumes the container has public read access.
//    * For private containers, you would typically generate a Shared Access Signature (SAS) URL on your backend
//    * and pass it to the client for secure, time-limited access.
//    * @param blobName The name of the blob.
//    * @returns The public URL of the blob.
//    */
//   getBlobPublicUrl(blobName: string): string {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return blockBlobClient.url;
//   }

//   // --- NEW METHODS START HERE ---

//   /**
//    * Asynchronously gets properties of the configured container.
//    * @returns An Observable that emits ContainerGetPropertiesResponse, or null if not found/error.
//    */
//   getContainerProperties(): Observable<ContainerGetPropertiesResponse | null> {
//     return from(this.containerClient.getProperties()).pipe(
//       catchError((error) => {
//         if (error.statusCode === 404) {
//           console.warn(`Container '${this.containerName}' not found.`);
//           return of(null);
//         }
//         console.error(
//           `Error getting container properties for '${this.containerName}':`,
//           error
//         );
//         return throwError(
//           () =>
//             new Error(`Failed to get container properties: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously deletes the configured container.
//    * WARNING: This will delete all blobs within the container. Use with extreme caution.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   deleteContainer(): Observable<void> {
//     return from(this.containerClient.delete()).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(
//           `Error deleting container '${this.containerName}':`,
//           error
//         );
//         return throwError(
//           () => new Error(`Failed to delete container: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously lists all containers in the storage account.
//    * @returns An Observable that emits an array of ContainerItem.
//    */
//   listContainers(): Observable<ContainerItem[]> {
//     const containers: ContainerItem[] = [];
//     return from(this.blobServiceClient.listContainers()).pipe(
//       switchMap(async (containerItems: any) => {
//         for await (const container of containerItems) {
//           containers.push(container);
//         }
//         return containers;
//       }),
//       catchError((error) => {
//         console.error("Error listing containers:", error);
//         return throwError(
//           () => new Error(`Failed to list containers: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously sets custom metadata on the configured container.
//    * @param metadata A dictionary of key-value pairs for metadata.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   setContainerMetadata(metadata: { [key: string]: string }): Observable<void> {
//     return from(this.containerClient.setMetadata(metadata)).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(
//           `Error setting container metadata for '${this.containerName}':`,
//           error
//         );
//         return throwError(
//           () => new Error(`Failed to set container metadata: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously gets the access policy (public access level) of the configured container.
//    * @returns An Observable that emits ContainerGetAccessPolicyResponse, or null if an error occurs.
//    */
//   getContainerAccessPolicy(): Observable<ContainerGetAccessPolicyResponse | null> {
//     return from(this.containerClient.getAccessPolicy()).pipe(
//       catchError((error) => {
//         console.error(
//           `Error getting container access policy for '${this.containerName}':`,
//           error
//         );
//         return of(null); // Return null on error for this specific method
//       })
//     );
//   }

//   /**
//    * Asynchronously sets custom metadata on a specific blob.
//    * @param blobName The name of the blob.
//    * @param metadata A dictionary of key-value pairs for metadata.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   setBlobMetadata(
//     blobName: string,
//     metadata: { [key: string]: string }
//   ): Observable<void> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.setMetadata(metadata)).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(`Error setting metadata for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to set blob metadata: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously sets index tags on a specific blob.
//    * @param blobName The name of the blob.
//    * @param tags A dictionary of key-value pairs for index tags.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   setBlobTags(
//     blobName: string,
//     tags: { [key: string]: string }
//   ): Observable<void> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.setTags(tags)).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(`Error setting tags for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to set blob tags: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously gets index tags of a specific blob.
//    * @param blobName The name of the blob.
//    * @returns An Observable that emits a dictionary of tags, or null if not found/error.
//    */
//   getBlobTags(blobName: string): Observable<{ [key: string]: string } | null> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.getTags()).pipe(
//       map((response) => response.tags || null),
//       catchError((error) => {
//         if (error.statusCode === 404) {
//           console.warn(`Blob '${blobName}' not found or has no tags.`);
//           return of(null);
//         }
//         console.error(`Error getting tags for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to get blob tags: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously changes the access tier of a block blob.
//    * @param blobName The name of the blob.
//    * @param tier The desired access tier ('Hot', 'Cool', or 'Archive').
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   changeBlobAccessTier(
//     blobName: string,
//     tier: "Hot" | "Cool" | "Archive"
//   ): Observable<void> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.setAccessTier(tier)).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(
//           `Error changing access tier for blob '${blobName}' to '${tier}':`,
//           error
//         );
//         return throwError(
//           () => new Error(`Failed to change blob access tier: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously sets the content type of a blob.
//    * @param blobName The name of the blob.
//    * @param contentType The new content type (e.g., 'image/png', 'application/json').
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   setBlobContentType(blobName: string, contentType: string): Observable<void> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(
//       blockBlobClient.setHTTPHeaders({ blobContentType: contentType })
//     ).pipe(
//       map(() => void 0),
//       catchError((error) => {
//         console.error(
//           `Error setting content type for blob '${blobName}':`,
//           error
//         );
//         return throwError(
//           () => new Error(`Failed to set blob content type: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously copies a blob from a source to a destination within the same storage account.
//    * @param sourceBlobName The name of the source blob.
//    * @param destinationBlobName The desired name for the destination blob.
//    * @param sourceContainerName Optional: The name of the source container if different from the default.
//    * @returns An Observable that emits the BlobItem of the new blob on success, or an error.
//    */
//   //   copyBlob(
//   //     sourceBlobName: string,
//   //     destinationBlobName: string,
//   //     sourceContainerName?: string
//   //   ): Observable<BlobItem> {
//   //     const sourceClient = sourceContainerName
//   //       ? this.blobServiceClient
//   //           .getContainerClient(sourceContainerName)
//   //           .getBlobClient(sourceBlobName)
//   //       : this.getBlockBlobClient(sourceBlobName);
//   //     const destinationClient = this.getBlockBlobClient(destinationBlobName);

//   //     return from(destinationClient.beginCopyFromURL(sourceClient.url)).pipe(
//   //       switchMap(async (poller) => {
//   //         await poller.pollUntilDone();
//   //         return this.getBlobProperties(destinationBlobName);
//   //       }),
//   //       map((properties) => ({
//   //         name: destinationBlobName,
//   //         size: properties?.contentLength,
//   //         url: destinationClient.url,
//   //         lastModified: properties?.lastModified,
//   //         contentType: properties?.contentType,
//   //         etag: properties?.etag,
//   //         metadata: properties?.metadata,
//   //       })),
//   //       catchError((error) => {
//   //         console.error(
//   //           `Error copying blob from '${sourceBlobName}' to '${destinationBlobName}':`,
//   //           error
//   //         );
//   //         return throwError(
//   //           () => new Error(`Failed to copy blob: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   /**
//    * Asynchronously moves a blob from a source to a destination within the same storage account.
//    * This is implemented as a copy followed by a delete.
//    * @param sourceBlobName The name of the source blob.
//    * @param destinationBlobName The desired name for the destination blob.
//    * @param sourceContainerName Optional: The name of the source container if different from the default.
//    * @returns An Observable that emits the BlobItem of the new blob on success, or an error.
//    */
//   //   moveBlob(
//   //     sourceBlobName: string,
//   //     destinationBlobName: string,
//   //     sourceContainerName?: string
//   //   ): Observable<BlobItem> {
//   //     return this.copyBlob(
//   //       sourceBlobName,
//   //       destinationBlobName,
//   //       sourceContainerName
//   //     ).pipe(
//   //       switchMap((copiedBlob) =>
//   //         this.deleteBlob(sourceBlobName).pipe(
//   //           map(() => copiedBlob) // Return the copied blob item after successful deletion of source
//   //         )
//   //       ),
//   //       catchError((error) => {
//   //         console.error(
//   //           `Error moving blob from '${sourceBlobName}' to '${destinationBlobName}':`,
//   //           error
//   //         );
//   //         return throwError(
//   //           () => new Error(`Failed to move blob: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   /**
//    * Asynchronously acquires a lease on a blob, providing exclusive write access.
//    * @param blobName The name of the blob.
//    * @param duration The lease duration in seconds (15 to 60, or -1 for infinite).
//    * @returns An Observable that emits the lease ID on success, or an error.
//    */
//   //   acquireBlobLease(
//   //     blobName: string,
//   //     duration: number = 60
//   //   ): Observable<string> {
//   //     const blockBlobClient = this.getBlockBlobClient(blobName);
//   //     return from(blockBlobClient.acquireLease(duration)).pipe(
//   //       map((response) => response.leaseId || ""),
//   //       catchError((error) => {
//   //         console.error(`Error acquiring lease for blob '${blobName}':`, error);
//   //         return throwError(
//   //           () => new Error(`Failed to acquire blob lease: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   //   /**
//   //    * Asynchronously releases a lease on a blob.
//   //    * @param blobName The name of the blob.
//   //    * @param leaseId The lease ID to release.
//   //    * @returns An Observable that completes on success, or emits an error.
//   //    */
//   //   releaseBlobLease(blobName: string, leaseId: string): Observable<void> {
//   //     const blockBlobClient = this.getBlockBlobClient(blobName);
//   //     return from(blockBlobClient.releaseLease(leaseId)).pipe(
//   //       map(() => void 0),
//   //       catchError((error) => {
//   //         console.error(
//   //           `Error releasing lease for blob '${blobName}' with ID '${leaseId}':`,
//   //           error
//   //         );
//   //         return throwError(
//   //           () => new Error(`Failed to release blob lease: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   /**
//    * Asynchronously breaks a lease on a blob, forcing its release.
//    * @param blobName The name of the blob.
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   //   breakBlobLease(blobName: string): Observable<void> {
//   //     const blockBlobClient = this.getBlockBlobClient(blobName);
//   //     return from(blockBlobClient.breakLease()).pipe(
//   //       map(() => void 0),
//   //       catchError((error) => {
//   //         console.error(`Error breaking lease for blob '${blobName}':`, error);
//   //         return throwError(
//   //           () => new Error(`Failed to break blob lease: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   /**
//    * Asynchronously creates a snapshot of a blob.
//    * A snapshot is a read-only version of a blob at a specific point in time.
//    * @param blobName The name of the blob to snapshot.
//    * @returns An Observable that emits the BlobItem of the created snapshot on success, or an error.
//    */
//   createBlobSnapshot(blobName: string): Observable<BlobItem> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.createSnapshot()).pipe(
//       map((response) => ({
//         name: blobName,
//         url: blockBlobClient.url,
//         snapshot: response.snapshot, // The snapshot timestamp
//         lastModified: response.date,
//       })),
//       catchError((error) => {
//         console.error(`Error creating snapshot for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to create blob snapshot: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously deletes a specific snapshot of a blob.
//    * @param blobName The name of the blob.
//    * @param snapshot The snapshot timestamp string (e.g., from `createBlobSnapshot` response).
//    * @returns An Observable that completes on success, or emits an error.
//    */
//   //   deleteBlobSnapshot(blobName: string, snapshot: string): Observable<void> {
//   //     const blockBlobClient = this.getBlockBlobClient(blobName);
//   //     return from(
//   //       blockBlobClient.delete({ deleteSnapshots: "only", snapshot })
//   //     ).pipe(
//   //       map(() => void 0),
//   //       catchError((error) => {
//   //         console.error(
//   //           `Error deleting snapshot '${snapshot}' for blob '${blobName}':`,
//   //           error
//   //         );
//   //         return throwError(
//   //           () => new Error(`Failed to delete blob snapshot: ${error.message}`)
//   //         );
//   //       })
//   //     );
//   //   }

//   /**
//    * Asynchronously lists all snapshots for a specific blob.
//    * @param blobName The name of the blob.
//    * @returns An Observable that emits an array of BlobItem representing the snapshots.
//    */
//   listBlobSnapshots(blobName: string): Observable<BlobItem[]> {
//     const snapshots: BlobItem[] = [];
//     return from(
//       this.containerClient.listBlobsFlat({
//         prefix: blobName,
//         includeSnapshots: true,
//       })
//     ).pipe(
//       switchMap(async (blobItems: any) => {
//         for await (const blob of blobItems) {
//           if (blob.snapshot && blob.name === blobName) {
//             // Ensure it's a snapshot of the target blob
//             const blockBlobClient = this.getBlockBlobClient(
//               blob.name
//             ).withSnapshot(blob.snapshot);
//             try {
//               const properties = await blockBlobClient.getProperties();
//               snapshots.push({
//                 name: blob.name,
//                 url: blockBlobClient.url,
//                 snapshot: blob.snapshot,
//                 size: blob.properties.contentLength,
//                 lastModified: properties.lastModified,
//                 contentType: properties.contentType,
//               });
//             } catch (propError) {
//               console.warn(
//                 `Could not get properties for snapshot '${blob.snapshot}' of blob '${blob.name}':`,
//                 propError
//               );
//               snapshots.push({
//                 name: blob.name,
//                 url: blockBlobClient.url,
//                 snapshot: blob.snapshot,
//                 size: blob.properties.contentLength,
//               });
//             }
//           }
//         }
//         return snapshots;
//       }),
//       catchError((error) => {
//         console.error(`Error listing snapshots for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to list blob snapshots: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously downloads a specific byte range of a blob.
//    * @param blobName The name of the blob.
//    * @param offset The starting byte offset.
//    * @param count The number of bytes to download.
//    * @returns An Observable that emits an ArrayBuffer containing the downloaded range data.
//    */
//   downloadBlobRange(
//     blobName: string,
//     offset: number,
//     count: number
//   ): Observable<ArrayBuffer> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.download(offset, count)).pipe(
//       switchMap(async (downloadResponse: BlobDownloadResponseParsed) => {
//         if (!downloadResponse.blobBody) {
//           throw new Error(
//             `Blob body is empty for range download of '${blobName}'.`
//           );
//         }
//         const blob = await downloadResponse.blobBody;
//         return blob.arrayBuffer();
//       }),
//       catchError((error) => {
//         console.error(`Error downloading range for blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to download blob range: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * Asynchronously checks if a blob exists in the configured container.
//    * @param blobName The name of the blob to check.
//    * @returns An Observable that emits true if the blob exists, false otherwise.
//    */
//   doesBlobExist(blobName: string): Observable<boolean> {
//     const blockBlobClient = this.getBlockBlobClient(blobName);
//     return from(blockBlobClient.exists()).pipe(
//       catchError((error) => {
//         console.error(`Error checking existence of blob '${blobName}':`, error);
//         return throwError(
//           () => new Error(`Failed to check blob existence: ${error.message}`)
//         );
//       })
//     );
//   }

//   /**
//    * WARNING: FOR DEVELOPMENT/DEMONSTRATION PURPOSES ONLY.
//    * Asynchronously generates a client-side Shared Access Signature (SAS) URL for a blob.
//    * In a production environment, SAS tokens should ALWAYS be generated on a secure backend
//    * to prevent exposing your storage account key.
//    * This method requires `AccountName` and `AccountKey` to be available in `environment.ts`.
//    * @param blobName The name of the blob.
//    * @param permissions The permissions for the SAS (e.g., 'r' for read, 'w' for write, 'd' for delete, 'l' for list).
//    * @param expiryMinutes The duration in minutes for which the SAS token will be valid.
//    * @returns An Observable that emits the generated SAS URL.
//    */
//   generateClientSideSasUrl(
//     blobName: string,
//     permissions: string,
//     expiryMinutes: number
//   ): Observable<string> {
//     if (!this.accountName || !this.accountKey) {
//       return throwError(
//         () =>
//           new Error(
//             "AccountName and AccountKey are required in environment.ts for client-side SAS generation. This is for development only."
//           )
//       );
//     }

//     const sharedKeyCredential = new StorageSharedKeyCredential(
//       this.accountName,
//       this.accountKey
//     );

//     const sasOptions: BlobSASSignatureValues = {
//       containerName: this.containerName,
//       blobName: blobName,
//       permissions: BlobSASPermissions.parse(permissions),
//       startsOn: new Date(),
//       expiresOn: new Date(new Date().valueOf() + expiryMinutes * 60 * 1000),
//     };

//     const sasToken = generateBlobSASQueryParameters(
//       sasOptions,
//       sharedKeyCredential
//     ).toString();
//     const blobUrl = this.getBlockBlobClient(blobName).url; // Get the base URL
//     return of(`${blobUrl}?${sasToken}`);
//   }
// }
