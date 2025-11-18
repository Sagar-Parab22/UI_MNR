export const environment = {
  //Build = ng build --configuration=uat
  // UAT file//

  displayName: "uat",
  uat: true,
  production: false,

  apiBaseUrl: "https://cma-jeddah-uat.logstarerp.com/mnrapi/mnr",

  DMSUrl:
    "https://cmajeddahuatdp.logstarerp.com/DMS/EmptyGateIn/GetContainerListForMNR",
  GeoId: "1",

  apiVersion: "v1",

  EntraUserUrl: "https://cmajeddahuatue.logstarerp.com/login",

  EntraUserUrlDirect:
    "https://cmajeddahuatue.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  sessionTimeoutURL:
    "https://cmajeddahuatue.logstarerp.com/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  EntraUserAPIUrl: "https://cma-jeddah-uat.logstarerp.com/umapi/umn/v1/",

  logoutUrl: "https://cmajeddahuatueapi.logstarerp.com/api/Auth/logout",
  homeUrl: "https://cmajeddahuatue.logstarerp.com/apppallet",
  //------------------------------------------------------------------------------------------------//

  // apiBaseUrl: "https://cmajeddahuat.logstarerp.com/mnrapi/mnr",

  // DMSUrl:
  //   "https://cmajeddahuat.logstarerp.com/dp/DMS/EmptyGateIn/GetContainerListForMNR",
  // GeoId: "1",

  // apiVersion: "v1",

  // EntraUserUrl: "https://cmajeddahuat.logstarerp.com/ue/login",

  // EntraUserUrlDirect:
  //   "https://cmajeddahuat.logstarerp.com/ue/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  // sessionTimeoutURL:
  //   "https://cmajeddahuat.logstarerp.com/ue/login?Appkey=2F546BE6-9FF1-4A7C-B2FA-ADF0689A0895&SiteKey=2A1A1555-50E8-4DB3-96E6-1F8B3A6F02D5&EntityKey=021C2749-D2EB-4A95-A779-70039435D6B9&ReturnUrl=/customer/123",

  // EntraUserAPIUrl: "https://cmajeddahuat.logstarerp.com/umapi/umn/v1/",

  // logoutUrl: "https://cmajeddahuat.logstarerp.com/ueapi/api/Auth/logout",
  // homeUrl: "https://cmajeddahuat.logstarerp.com/ue/apppallet",

  //------------------------------------------------------------------------------------------------//

  azureStorageBaseUrl: "https://jeddahuatstgaccmnr.blob.core.windows.net",
  azureStorageConnectionString:
    "https://jeddahuatstgaccmnr.blob.core.windows.net/dmg-images?sp=racwdli&st=2025-11-14T09:38:20Z&se=2025-11-14T17:35:20Z&sv=2024-11-04&sr=c&sig=idSiVoYe5QX%2FkcRZxQrzmSIf%2FLfOmIs1E1%2FHwDZczoI%3D",
  azureStorageContainerName: "dmg-images",
  sasToken:
    "sp=racwdli&st=2025-11-14T09:38:20Z&se=2025-11-14T17:35:20Z&sv=2024-11-04&sr=c&sig=idSiVoYe5QX%2FkcRZxQrzmSIf%2FLfOmIs1E1%2FHwDZczoI%3D",

  //------------------------------------------------------------------------------------------------//

  encryption: {
    aesGcmKey: "h/1pJMEzA3h+0mVtBa3qgWMr6c3GMOLpNyrN4nFwJvE=",
    aesCbcKey: "U0ZVWXpGb3BaeE9IVHhmWA==",
    aesCbcIV: "aHVudGVyM3Byb2pfSXY=",
  },
};
