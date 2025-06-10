export const environment = {
  production: false,
  apiBaseUrl: "https://localhost:7252/mnr",
  // apiBaseUrl: 'http://172.16.23.54:4900/mnr',
  DMSUrl: "http://172.16.23.54:7005/DMS/EmptyGateIn/GetContainerListForMNR",
  apiVersion: "v1", // ✅ base URL for development
  userDetailApi: "http://172.16.23.54:9091/",
  EntraUserUrl: "http://172.16.23.54:9293/login",
  sessionTimeoutURL:
    "http://172.16.23.54:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",
  EntraUserAPIUrl: "http://172.16.23.54:9091/umn/v1/",
  logoutUrl: "https://umnapiqa.logstarerp.com/api/Auth/logout",
  azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  azureStorageConnectionString:
    "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-05T12:16:11Z&se=2025-06-09T20:16:11Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-05T12:16:11Z&ske=2025-06-09T20:16:11Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=wk9y7%2BPOGg%2FjUJVm4jsKWVcZlgVVb%2Fchdrx0fasAo%2Fo%3D",
  azureStorageContainerName: "images-1",
  sasToken:
    "sp=racwdli&st=2025-06-05T12:16:11Z&se=2025-06-09T20:16:11Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-05T12:16:11Z&ske=2025-06-09T20:16:11Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=wk9y7%2BPOGg%2FjUJVm4jsKWVcZlgVVb%2Fchdrx0fasAo%2Fo%3D",
};
