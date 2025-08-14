export const environment = {
  //Production file//
  displayName: "Production",
  production: true,

  // //  apiBaseUrl: "https://localhost:7252/mnr",

  //  apiBaseUrl: "http://172.16.23.54:4969/mnr",

  // DMSUrl: "http://172.16.23.54:8030/DMS/EmptyGateIn/GetContainerListForMNR",

  // apiVersion: "v1",

  // EntraUserUrl: "http://172.16.22.100:9293/login",

  // EntraUserUrlDirect:
  //   "http://172.16.22.100:9293/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  // sessionTimeoutURL:
  //   "http://172.16.22.100:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",

  // EntraUserAPIUrl: "http://172.16.22.100:9091/umn/v1/",

  // logoutUrl: "https://uedevapi.logstarerp.com/api/Auth/logout",

  //------------------------------------------------------------------------------------------------//

  // azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  // azureStorageConnectionString:
  //   "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",
  // azureStorageContainerName: "images-1",
  // sasToken:
  //   "sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",

  //------------------------------------------------------------------------------------------------//

  //Deployment//

  // apiBaseUrl: "http://172.16.23.54:4969/mnr",

  // DMSUrl: "http://172.16.23.54:8030/DMS/EmptyGateIn/GetContainerListForMNR",

  // apiVersion: "v1",

  // EntraUserUrl: "http://172.16.23.54:9293/login",

  // EntraUserUrlDirect:
  //   "http://172.16.23.54:9293/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  // sessionTimeoutURL:
  //   "http://172.16.23.54:9293/login?Appkey=01341779-797C-4455-A291-E23FC10CBD34&SiteKey=2222&EntityKey=333&ReturnUrl=",

  // EntraUserAPIUrl: "http://172.16.23.54:9091/umn/v1/",

  // logoutUrl: "https://umnapiqa.logstarerp.com/api/Auth/logout",

  //------------------------------------------------------------------------------------------------//

  //DEMO//

  apiBaseUrl: "http://172.16.22.188:6690/mnr",

  DMSUrl: "http://172.16.23.54:8030/DMS/EmptyGateIn/GetContainerListForMNR",

  apiVersion: "v1",

  EntraUserUrl: "https://userentrydemo.logstarerp.com",

  EntraUserUrlDirect:
    "https://userentrydemo.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  sessionTimeoutURL:
  "https://userentrydemo.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  EntraUserAPIUrl: "https://usermgmtapidemo.logstarerp.com/umn/v1/",

  logoutUrl: "https://userentryapidemo.logstarerp.com/api/Auth/logout",
  homeUrl: "https://userentrydemo.logstarerp.com/apppallet",

  azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  azureStorageConnectionString:
    "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",
  azureStorageContainerName: "images-1",
  sasToken:
    "sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",

    encryption: {
      aesGcmKey: "h/1pJMEzA3h+0mVtBa3qgWMr6c3GMOLpNyrN4nFwJvE=",
      aesCbcKey: "U0ZVWXpGb3BaeE9IVHhmWA==",
      aesCbcIV: "aHVudGVyM3Byb2pfSXY=",
    },
};
