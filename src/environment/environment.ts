export const environment = {
  production: false,

  //Development//

  // apiBaseUrl: "https://localhost:7252/mnr",

  apiBaseUrl: "http://172.16.23.54:4900/mnr",

  DMSUrl: "http://172.16.22.100:7005/DMS/EmptyGateIn/GetContainerListForMNR",

  apiVersion: "v1",

  EntraUserUrl: "http://172.16.22.100:9293/login",

  EntraUserUrlDirect:
    "http://172.16.22.100:9293/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  sessionTimeoutURL:
    "http://172.16.22.100:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",

  EntraUserAPIUrl: "http://172.16.22.100:9091/umn/v1/",

  logoutUrl: "https://uedevapi.logstarerp.com/api/Auth/logout",

  //------------------------------------------------------------------------------------------------//

  azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  azureStorageConnectionString:
    "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-18T11:01:42Z&se=2025-06-24T19:01:42Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-18T11:01:42Z&ske=2025-06-24T19:01:42Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=GG9giigSI1VjkPBUv%2BXWw99H%2F%2B8TiDTxjia0TD101kc%3D",
  azureStorageContainerName: "images-1",
  sasToken:
    "sp=racwdli&st=2025-06-18T11:01:42Z&se=2025-06-24T19:01:42Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-18T11:01:42Z&ske=2025-06-24T19:01:42Z&sks=b&skv=2024-11-04&sv=2024-11-04&sr=c&sig=GG9giigSI1VjkPBUv%2BXWw99H%2F%2B8TiDTxjia0TD101kc%3D",

  //------------------------------------------------------------------------------------------------//

  //Deployment//

  // apiBaseUrl: "http://172.16.23.54:4900/mnr",

  // DMSUrl: "http://172.16.23.54:7005/DMS/EmptyGateIn/GetContainerListForMNR",

  // apiVersion: "v1",

  // EntraUserUrl: "http://172.16.23.54:9293/login",

  // EntraUserUrlDirect:
  //   "http://172.16.23.54:9293/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  // sessionTimeoutURL:
  //   "http://172.16.23.54:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",

  // EntraUserAPIUrl: "http://172.16.23.54:9091/umn/v1/",

  // logoutUrl: "https://umnapiqa.logstarerp.com/api/Auth/logout",
};
