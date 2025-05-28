export const environment = {
  production: false,
  apiBaseUrl: "https://localhost:7252/mnr",
  DMSUrl: "http://172.16.23.54:7005/DMS/EmptyGateIn/GetContainerListForMNR",
  apiVersion: "v1", // ✅ base URL for development
  azureStorageConnectionString: "YOUR_AZURE_STORAGE_CONNECTION_STRING_HERE",
  // Replace with the name of your Azure Blob Storage container.
  azureStorageContainerName: "your-blob-container-name",
};
