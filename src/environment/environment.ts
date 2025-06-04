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
  azureStorageConnectionString: "https://mnrblbstg01.blob.core.windows.net/?sp=rcwl&st=2025-06-03T12:59:12Z&se=2025-06-07T20:59:12Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-03T12:59:12Z&ske=2025-06-07T20:59:12Z&sks=b&skv=2024-11-04&sip=10.81.234.9&sv=2024-11-04&sr=c&sig=oHB1i9yqYL6T8xlF1GnIYCF1HdaSbLKyDg2KL7J%2F%2FrE%3D",
  azureStorageContainerName: "images-1",
  sasToken:"sp=rcwl&st=2025-06-02T09:04:07Z&se=2025-07-01T17:04:07Z&sv=2024-11-04&sr=c&sig=yufzvRmeVYIueNaF3LPgG4Stq44hOtJ4gM88msUOtGc%3D",
};
