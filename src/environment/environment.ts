export const environment = {
  //Build = ng build --configuration=prod
  //Production file//
  displayName: "Production",
  production: true,

  //DEMO//

  apiBaseUrl: "http://172.16.22.188:6690/mnr",

  DMSUrl: "http://172.16.22.188:8030/DMS/EmptyGateIn/GetContainerListForMNR",
  GeoId: "1",

  apiVersion: "v1",

  EntraUserUrl: "https://userentrydemo.logstarerp.com",

  EntraUserUrlDirect:
    "https://userentrydemo.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  sessionTimeoutURL:
    "https://userentrydemo.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  EntraUserAPIUrl: "https://usermgmtapidemo.logstarerp.com/umn/v1/",

  logoutUrl: "https://userentryapidemo.logstarerp.com/api/Auth/logout",
  homeUrl: "https://userentrydemo.logstarerp.com/apppallet",

  azureStorageBaseUrl: "https://jeddahuatstgaccmnr.blob.core.windows.net",
  azureStorageConnectionString:
    "https://jeddahuatstgaccmnr.blob.core.windows.net/demo-images?sp=racwdli&st=2025-11-14T09:38:20Z&se=2025-11-14T17:35:20Z&sv=2024-11-04&sr=c&sig=idSiVoYe5QX%2FkcRZxQrzmSIf%2FLfOmIs1E1%2FHwDZczoI%3D",
  azureStorageContainerName: "demo-images",
  sasToken:
    "sp=racwdli&st=2025-11-14T09:38:20Z&se=2025-11-14T17:35:20Z&sv=2024-11-04&sr=c&sig=idSiVoYe5QX%2FkcRZxQrzmSIf%2FLfOmIs1E1%2FHwDZczoI%3D",

  encryption: {
    aesGcmKey: "h/1pJMEzA3h+0mVtBa3qgWMr6c3GMOLpNyrN4nFwJvE=",
    aesCbcKey: "U0ZVWXpGb3BaeE9IVHhmWA==",
    aesCbcIV: "aHVudGVyM3Byb2pfSXY=",
  },
};
