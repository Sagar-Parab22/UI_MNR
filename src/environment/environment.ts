export const environment = {
  production: false,
  apiBaseUrl: "https://localhost:7252/mnr",
  // apiBaseUrl: 'http://172.16.23.54:4900/mnr',
  DMSUrl: "http://172.16.23.54:7005/DMS/EmptyGateIn/GetContainerListForMNR",
  apiVersion: "v1", // ✅ base URL for development
  userDetailApi: "http://172.16.23.54:9091/GetUserDetails",
  EntraUserUrl: "http://172.16.23.54:9293/login",
  sessionTimeoutURL:
    "http://172.16.23.54:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",
  EntraUserAPIUrl: "http://172.16.23.54:9091/",
  logoutUrl: "https://umnapiqa.logstarerp.com/api/Auth/logout",
  azureStorageConnectionString: "YOUR_AZURE_STORAGE_CONNECTION_STRING_HERE",
  azureStorageContainerName: "your-blob-container-name",
};
