export const API_URLS = {
  // Authentication
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    REGISTER: "/api/auth/register",
    RESET: "/api/auth/reset-password",
    FORGOT_PASSWORD: "/api/auth/forgot-password",
  },

  APRV_PND_EST_WO: {
    CONDITION_CODE: "ConditionCode",
    QUALITY_CODE: "quality-codes",
    JOB_ORDERS: "job-orders/pending",
    WORK_ORDERS: "work-orders/pending",
    JO_ESTIMATE: "job-estimates",
    WO_ESTIMATE: "work-estimates",
  },
  CITY: {
    CITY: "city",
  },
  COUNTRY: {
    COUNTRY: "country",
  },
  CURRENCY: {
    CURRENCY: "Currency",
  },
  COMPO_CODE: {
    COMPONENTS: "ComponentCode",
    LIST_COMPONENTS: "ComponentCode", //{Camponent list},/info
    VIEW_COMPONENTS: "ComponentCode/ComponentIdEncode",
  },
  EDI_CONFIG: {
    EDI_CONFIG: "EDIConfiguration",
    OPERATOR_EDI_CONFIG: "EDIConfiguration/SiteID",
    OPERATOR_EDI: "operator-edi",
    COMMUNICATION_TYPE: "EDIConfiguration/GetCommunicationTypeList",
    LOAD_FREQUENCY: "EDIConfiguration/LoadFrequency",
  },
  EST_UNB_RES_QTY: {
    CONDITION_CODE: "condition-code",
    QUALITY_CODE: "quality-code",
    EST_JOB: "estimate-job",
    JOB_ASSIGN: "job-assignment",
    JOB_ASSIGN_BULK: "job-assignment/bulk",
    UNBLOCK_ISS: "unblock-issuance",
  },
  EST_CREATE: {
    // using this for external container
    CONDITION_CODE: "EstimateCreation/ConditionCode",
    QUALITY_CODE: "EstimateCreation/QualityCode",
    OPERATOR_CODE: "EstimateCreation/OperatorCode",
    MANUFACTURER_YEARS: "EstimateCreation/ManufactureYear",
    GRADE: "EstimateCreation/GradeDetail",
    ISO_SIZE_TYPE: "EstimateCreation/ISOSizeType",
    PENDING_ESTIMATES: "EstimateCreation/PendingEstimates",
    GET_BY_CONTAINER: "EstimateCreation/ViewPendingEstimationDetail",
    ESTIMATES: "estimate", //{estimateId}
    OPERATORS: "operators",
    ESTIMATIONS: "estimations", //{estimateId}/image,{estimateId}/damage-container-image
    UOM_PARTS: "units-of-measure/parts",
    UOM_EST: "units-of-measure/estimations",
    GRADES: "grades",
    REPAIR_STAFF: "repair-staff",
    REPAIR_SETS: "repair-sets",
    ISO_SIZE_LIST: "EstimateCreation/ISOList",
    LOV: "lov",
    MANUFACTURER: "manufacturer",
    CURRENCY_DMS: "currency/dm",
    ISOS: "isos",
    SAVE_CONTAINER: "EstimateCreation/SaveEstimateSA",
    ESTIMATION_LIST: "EstimateCreation/PendingEstimates",
    ESTIMATE_TYPE: "EstimateCreation/EstimateType",
    ADD_ESTIMATION: "EstimateCreation/UpdateEstimate",
    UPLOAD_IMAGE: "EstimateCreation/UploadImage",
    IMAGE_OF_DAMAGE_CONTAINER: "EstimateCreation/ImageOfDamageContainer",
    ESTIMATION_DONE_BY: "EstimateCreation/RepairStaff",
    DEPOT_CONTAINER: "EstimateCreation/ViewPendingEstimationDetail",
    ADD_DEPOT_CONTAINER: "EstimateCreation/NewEstimate",
    ESTIMATION_STATUS: "EstimateCreation/LOVDetail",
    SCREEN_ESTIMATE_STATUS_ID: "EstimateCreation/dashboard-status",
    ADD_SCREEN_ESTIMATE_STATUS: "EstimateCreation/estimate-screen-status",
    
  },
  EXCH_RATE: {
    EXCH_RATE: "ExchangeRate/exchange-rate",
    CURR_RATE: "ExchangeRate/currency-rate",
  },
  GAS_TOOLS: {
    GAS_TOOL: "gas-tool", //{gasToolId}
    GAS_TOOLS: "GasTools", //{gasToolId}, {gasToolId}/info
    VIEW_GAS_TOOL: "GasTools/gasToolIdEncode/info",
  },
  HR_CODE: {},
  INV_MAP: {
    INV_MAP: "inventory-mapping", //{mappingId}
    REPAIR_SETS: "repair-sets",
    SITES: "sites",
    OPERATOR: "operator",
    PART: "part", //{partId}
    STOCK: "stock", //{stockId},{stockId}/vendors
    VEND_PRICE: "vendor/price",
    SPARE_PARTS_MAP: "spare-part/mapping",
    SPARE_PARTS_STOCK_UPDT: "spare-part/stock-update",
    REPAIR_MODE: "RepairModeCode/SaveRepairModeCode",
    UPDATE_REPAIR_MODE: "RepairModeCode",
    DELETE_REPAIR_MODE: "RepairModeCode",
    DELETE_REPAIR_MODE_SET: "RepairModeCode/RepairSetItem",
    LIST_REPAIR_MODE: "RepairModeCode/GetRepairSetList",
    VIEW_REPAIR_MODE: "RepairModeCode/GetRepairModeCodeSetById",
    REPAIR_SET_ITEM: "RepairModeCode/GetRepairSetItemList",
    STOCK_UPLOAD: "stock-upload",
    STOCK_UPLOAD_LIST: "stock-upload",
    ADD_MODE_CODE: "RepairModeCode/SaveNewModeCode",
    GET_MODE_CODE_SET_DETAIL: "RepairModeCode/GetModeCodeSetDetail",
    GET_REPAIR_MATERIAL_DETAIL: "RepairModeCode/GetRepairMaterialDetail",
    GET_REPAIR_MATERIAL_DETAIL_ID: "RepairModeCode/GetModeCodeSetDetail",
  },

  PART_CODE: {
    PART_CONTRACT: "part-contract", //{partContractId}
  },
  PEND_JOB_ORD_COMP: {
    QLTY_DAMAGE_CODE: "quality-damage-code",
    JOB_ORDERS: "job-orders",
    CONDITION_CODES: "condition-codes",
    QLTY_CODES: "quality-codes",
    TIMESHEETS: "timesheets",
  },
  REP_MAT_CD_COST: {
    REPAIR_MAT_COST: "RepairMaterialCodeCosts",
    VIEW_REPAIR_MAT_COST: "RepairMaterialCodeCosts/RepairMaterialID", //{Id}
  },
  REP_STAFF: {
    REPAIR_STAFF: "RepairStaff", //{staffId}
    VIEW_REPAIR_STAFF: "RepairStaff/RepairStaffIdEnCode",
    STAFF_CATEGORY: "RepairStaff/GetMNRStaffCategory",
  },
  RP_CODE: {
    REPAIR_CONTRACT: "repair-contract", //{contractId}
  },

  // User Management
  USER: {
    GET_PROFILE: "/api/users/profile",
    UPDATE_PROFILE: "/api/users/profile",
    CHANGE_PASSWORD: "/api/users/change-password",
  },

  // Dashboard
  DASHBOARD: {
    SUMMARY: "/api/dashboard/summary",
    STATISTICS: "/api/dashboard/statistics",
    GetEstimateForDoNotRepair: "EstimateCreation/GetEstimateForDoNotRepair",
    GetEstimateForPendingForApproval:
      "EstimateCreation/GetEstimateForPendingForApproval",
    GetEstimateForPendingJobOrder: "EstimateCreation/GetPendingJobOrderCount",
    GetEstimateForCompletedJobOrder:
      "EstimateCreation/GetCompletedJobOrderCount",
  },

  LOC_CODE: {
    LOCATION: "LocationCode",
    VIEW_LOCATION: "LocationCode/LocationIdEncode",
    REPAIR_CODDES: "LocationCode/GetRepairCodes",
    COMPONENT_CODES: "LocationCode/GetComponentCodes",
  },
  CONTRACT: {
    REPAIR_CONTRACT_LIST: "RepairContract",
    PART_CONTRACT_LIST: "PartCode/GetPartList",
    HOUR_CONTRACT_LIST: "HourCode/HrList",
    REPAIR_CONTRACT: "RepairContract/SaveCodeContract",
    PART_CONTRACT: "PartCode/UpdatePartContract",
    HOUR_CONTRACT: "HourCode/UpdateHourContract",
    PARTCONTRACT_CODE: "HourCode/ContractById",
    PARTCONTRACT_CODE_LIST: "PartCode/GetContractCode",
    OPERATOR_CODE_LIST: "RepairContract/OperatorCodeList",
  },

  // Reports
  REPORTS: {
    GENERATE: "/api/reports/generate",
    DOWNLOAD: "/api/reports/download",
    LIST: "/api/reports/list",
    FIELD_TYPES: "ReportCreation/GetFieldTypes",
    TYPE_LIST: "ReportCreation/GetReportTypeList",
    SAVE_REPORT_PARAMETERS: "ReportCreation/SaveReportParameters",
    GET_REPORT_PARAMETERS: "ReportCreation/GetReportParameters",
    SAVE_REPORT_CONFIG: "ReportCreation/ReportConfigSave",
    GET_REPORT_CONFIG: "ReportCreation/GetReportConfigList",
    GET_REPORT_CONFIG_DETAILS: "ReportCreation/GetReportConfigItem",
    DELETE_PARAMETERS: "ReportCreation/DeleteReportParameter",
    DELETE_QUERY: "ReportCreation/DeleteReportQuries",//By Nikhil Tembhe
    GET_REPORT_LIST: "ReportCreation/GetReportList",
    GET_REPORT_FILETYPE_LIST:"ReportCreation/GetReportFileTypeList",
    GET_REPORT_PARAM_LIST:"ReportCreation/GetReportParameterList",
    GET_REPORT_QUERYDATA_LIST:"ReportCreation/GetQueryDataList",
    SAVE_REPORT_CREATION:"ReportCreation/ReportCreationSave",
    DOWNLOAD_REPORT: "ReportCreation/DownloadReportFile",
    GET_REPORT_CREATION:"ReportCreation/GetReportCreationItem"
  },

  // Settings
  SETTINGS: {
    GET: "/api/settings",
    UPDATE: "/api/settings/update",
  },

  SPAREPARTS_INVENTORY: {
    GETSTCOKINVENTORY: "StockInventory",
    ADDSTCOKINVENTORY: "StockInventory/SparePartSave",
    VIEWSTCOKINVENTORY: "StockInventory/id",
    ADDEDITVENDORS: "StockInventory/AddEditVendorsDetails",
    GETVENDORLIST: "StockInventory/GetVendorsList",
    ADDEDITPARTS: "StockInventory/AddEditParts",
    DELETEVENDORS: "StockInventory/DeleteVendors",
  },

  SPAREPARTS: {
    GETVENDOR: "/spare-parts/vendors",
  },

  SPAREPARTS_INVENTORY_FILES: {
    GETSTCOKINVENTORYFILE: "uploadList",
    UPLOAD_INVENTORY: "SparePart/UploadInventory",
    DOWNLOAD_INVENTORY: "SparePart/SparePartStockMapping",
    DOWNLOAD_TEMPLATE: "SparePart/SparePartStockList",
    UPLOAD_CHANGE_INVENTORY: "SparePart/uploadStatusChange",
    VIEWINVENTORY: "SparePart/uploadList",
    STOCK_DETAIL: "SparePart/stock/StockId",
  },

  INVENTORY_CREDIT: {
    CREDIT_LIST: "SparePart/credititem",
    DEBIT_LIST: "SparePart/GetDebitItem",
    CREDIT_DEBIT_UPDATE: "SparePart/UpdateCreditDebit",
  },

  ////////// ViewInventoryMapping ///////////
  // SparePart/inventory

  INVENTORY_MAPPING: {
    SITE_LIST: "SparePart/site",
    OPERATOR_LIST: "SparePart/operator",
    PART_CODE_LIST: "SparePart/partno",
    GAS_TYPE_LIST: "SparePart/GetGASType",
    PART_NO_DETAILS: "SparePart/PartNoDetails",
    STOCK_LIST: "SparePart/stock",
    LIST_STOCK_INVENTORY: "StockInventory/InventoryMappingRepairModeCode",
    INVENTORY_MAPPING: "SparePart/inventory",
    UPDATE_STOCK_UPLOAD: "SparePart/UpdateInventoryMapping",
    VIEW_INVENTORY_MAPPING: "SparePart/InventoryDetails/ID",
    STOCK_UPLOAD: "SparePart/InventoryStockUpload",
    DELETE_STOCK_INVENTORY: "SparePart/InventoryDetailStatusChange",
    EDIT_SPAREPART_MAPPING: "SparePart/inventory/inventoryId",
    DELETE_INVENTORY_MAPPING: "SparePart/inventory/mappingId",
  },

  ESTIMATION_CREATION: {
    LOCATION_CODE: "EstimateCreation/LocationCode",
    COMPONENT_CODE: "EstimateCreation/ComponentCodeList",
    DAMAGE_TYPE: "EstimateCreation/DamageType",
    REPAIR_TYPE: "EstimateCreation/RepairTypeItem",
    RESPONSIBLE_TYPE: "EstimateCreation/LOVDetail",
    UOM: "EstimateCreation/EstimationUOM",
    REPAIRMODE_CODE: "EstimateCreation/RepairSetItem",
    PARTCODE: "EstimateCreation/PartCode",
    PARTNUMBERUOM: "EstimateCreation/PartUOM",
    MAX_QTY: "EstimateCreation/BindSelectedPartQty",
    REPAIR_SETITEM_DETAILS: "EstimateCreation/RepairSetItemDetails",
    MANUFACTURE_NAME: "EstimateCreation/ManufactureName",
    DELETE_ESTIMATE: "PendingApproval/DeleteEstimateDetails",
    PRINT_ESTIMATE: "PendingApproval/PrintEstimate",
    PRINT_WORKORDER: "PendingApproval/PrintEstimatePendingWorkOrderDetails",

    STOCKPART_MAPPING: "EstimateCreation/CheckStockPartNoMappedAgainstPartno",
    CURRENCY_LIST: "EstimateCreation/CurrencyList",

  },

  ESTIMATION_APPROVAL: {
    GET_ESTIMATE_BY_ID: "PendingApproval/GetById",
    UPDATE_ESTIMATE: "ApprovePendingEstimateWO/UpdateStatus",
    DELETE_ESTIMATE: "ApprovePendingEstimateWO/DeleteEstimate",
    EmailApproval_DATA: "ApprovePendingEstimateWO/RepairSetDetails",
    EmailApproval: "ApprovePendingEstimateWO/EmailApproval",
    ESTIMATE_APPROVE_STATUS:"EstimateCreation/EstimateStatus"
  },

  WORKJOBORDER: {
    GET_WORKORDERDATA: "ApprovePendingEstimateWO/GetPendingWorkOrderDetails",
    GET_JOBORDERDATA: "ApprovePendingEstimateWO/GetPendingJobOrderDetails",
    GET_STAFFDETAILS: "ApprovePendingEstimateWO/GetStaffDetails",
    UPDATE_JOBORDER: "ApprovePendingEstimateWO/AssignJobOrderToStaff",
    DELETE_JOBORDER: "PendingJobOrderCompletion/DeleteJobOrder",
    DELETE_WORKORDER: "ApprovePendingEstimateWO/DeleteWorkOrderOrEstimate",
    ApprovePendingEstimateWO: "ApprovePendingEstimateWO/SPDetail",
    REASSIGNWORKORDER: "PendingJobOrderCompletion/ReAssignJobOrder",
    UPDATE_CONSUMED_ISSUANCE: "PendingJobOrderCompletion/UpdateConsumedIssuance",
  },

  CLOUSER: {
    PENDINGJOBOREDER_LIST: "PendingJobOrderCompletion",
    REASSIGNJOBOREDER_LIST: "PendingJobOrderCompletion/ReassignJobOrderDetail",
    TIMESHEET_LIST: "PendingJobOrderCompletion/TimeSheetList",
    COMPLETEJOBOREDER: "PendingJobOrderCompletion/CompleteJobOrder",
    INSERTTIMESHEET: "PendingJobOrderCompletion/InsertTimeSheet",
    COMPLETEJOBORDER: "PendingJobOrderCompletion/CompleteJobOrder",
  },

  LOGS: {
    ERRORLOG_LIST: "AuditLogList/GetErrorLogs",
    AUDITLOG_LIST: "AuditLogList/GetItems",
    TABLE_NAME: "AuditLogList/TableNames",
    USER_NAVIGATION: "AuditLogList/GetUserNavigation",
    LOG_NAVIGATION: "AuditLogList/SaveUserNavigation",
    USER_LIST: "AuditLogList/UserNames",
  },
};
