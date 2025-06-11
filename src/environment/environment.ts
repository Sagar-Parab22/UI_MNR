export const environment = {
  production: false,
  apiBaseUrl: "https://localhost:7252/mnr",
  // apiBaseUrl: "http://172.16.23.54:4900/mnr",
  DMSUrl: "http://172.16.23.54:7005/DMS/EmptyGateIn/GetContainerListForMNR",
  apiVersion: "v1", // ✅ base URL for development
  // userDetailApi: "http://172.16.23.54:9091/umn/v1/",
  EntraUserUrl: "http://172.16.23.54:9293/login",
  EntraUserUrlDirect:
    "http://172.16.23.54:9293/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",
  sessionTimeoutURL:
    "http://172.16.23.54:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",
  EntraUserAPIUrl: "http://172.16.23.54:9091/umn/v1/",
  logoutUrl: "https://umnapiqa.logstarerp.com/api/Auth/logout",
  azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  azureStorageConnectionString:
    "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-05T12:16:11Z&se=2025-06-09T20:16:11Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-05T12:16:11Z&ske=2025-06-09T20:16:11Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=wk9y7%2BPOGg%2FjUJVm4jsKWVcZlgVVb%2Fchdrx0fasAo%2Fo%3D",
  // azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  // azureStorageConnectionString:
  //   "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-10T11:53:15Z&se=2025-06-16T19:53:15Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-10T11:53:15Z&ske=2025-06-16T19:53:15Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=7guzU1j7aTIC%2B5ZXh%2Bk3vzOP%2B4CbHTlHBE0wGFxcRsU%3D",
  azureStorageContainerName: "images-1",
  sasToken:
    "sp=racwdli&st=2025-06-05T12:16:11Z&se=2025-06-09T20:16:11Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-05T12:16:11Z&ske=2025-06-09T20:16:11Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=wk9y7%2BPOGg%2FjUJVm4jsKWVcZlgVVb%2Fchdrx0fasAo%2Fo%3D",
};
