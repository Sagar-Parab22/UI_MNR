export const environment = {
  //Build = ng build --configuration=uat
  // UAT file//

  displayName: "uat",
  uat: true,
  production: false,

  apiBaseUrl: "https://cma-jeddah-uat.logstarerp.com/mnrapi/mnr",

  DMSUrl:
    "https://cma-jeddah-uat.logstarerp.com/dpapi/DMS/EmptyGateIn/GetContainerListForMNR",

  apiVersion: "v1",

  EntraUserUrl: "https://cmajeddahuatue.logstarerp.com/login",

  EntraUserUrlDirect:
    "https://cmajeddahuatue.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  sessionTimeoutURL:
    "https://cmajeddahuatue.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  EntraUserAPIUrl: "https://cma-jeddah-uat.logstarerp.com/umapi/umapi/umn/v1/",

  logoutUrl: "https://cma-jeddah-uat.logstarerp.com/ueapi/api/Auth/logout",
  homeUrl: "https://cmajeddahuatue.logstarerp.com/apppallet",

  //------------------------------------------------------------------------------------------------//

  azureStorageBaseUrl: "https://mnrblbstg01.blob.core.windows.net",
  azureStorageConnectionString:
    "https://mnrblbstg01.blob.core.windows.net/?sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",
  azureStorageContainerName: "images-1",
  sasToken:
    "sp=racwdli&st=2025-06-24T11:11:23Z&se=2025-09-29T19:11:23Z&sv=2024-11-04&sr=c&sig=5OuCnqQwwfKYlIgBqvOa5AHLgLUEhHqJTWxpr1LWIL4%3D",

  //------------------------------------------------------------------------------------------------//

  encryption: {
    aesGcmKey: "h/1pJMEzA3h+0mVtBa3qgWMr6c3GMOLpNyrN4nFwJvE=",
    aesCbcKey: "U0ZVWXpGb3BaeE9IVHhmWA==",
    aesCbcIV: "aHVudGVyM3Byb2pfSXY=",
  },
};
