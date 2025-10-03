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
    GET_CITY: "city/list",
  },
  COUNTRY: {
    COUNTRY: "country",
    GET_COUNTRY: "country/list",
  },
  CURRENCY: {
    CURRENCY: "currency",
    GET_CURRENCY: "currency/list",
  },
  COMPO_CODE: {
    COMPONENTS: "component-code",
    LIST_COMPONENTS: "component-code/list", //{Camponent list},/info
    VIEW_COMPONENTS: "component-code",
  },
  EDI_CONFIG: {
    EDI_CONFIG: "edi-configuration",
    OPERATOR_EDI_CONFIG: "edi-configuration/site",
    OPERATOR_EDI: "operator-edi",
    COMMUNICATION_TYPE: "edi-configuration/communication-type-list",
    LOAD_FREQUENCY: "edi-configuration/load-frequency",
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
    CONDITION_CODE: "estimate-creation/condition-code",
    QUALITY_CODE: "estimate-creation/quality-code",
    OPERATOR_CODE: "estimate-creation/operator-code",
    MANUFACTURER_YEARS: "estimate-creation/manufacture-year",
    GRADE: "estimate-creation/grade-detail",
    ISO_SIZE_TYPE: "estimate-creation/iso-size-type",
    ESTIMATES: "estimate", //{estimateId}
    OPERATORS: "operators",
    ESTIMATIONS: "estimations", //{estimateId}/image,{estimateId}/damage-container-image
    UOM_PARTS: "units-of-measure/parts",
    UOM_EST: "units-of-measure/estimations",
    GRADES: "grades",
    REPAIR_STAFF: "repair-staff",
    REPAIR_SETS: "repair-sets",
    ISO_SIZE_LIST: "estimate-creation/iso-list",
    LOV: "lov",
    MANUFACTURER: "manufacturer",
    CURRENCY_DMS: "currency/dm",
    ISOS: "isos",
    SAVE_CONTAINER: "estimate-creation/save-estimatesa",
    ESTIMATION_LIST: "estimate-creation/pending-estimates",
    ESTIMATE_TYPE: "estimate-creation/estimate-type",
    ADD_ESTIMATION: "estimate-creation/estimate",
    UPLOAD_IMAGE: "estimate-creation/upload-image",
    IMAGE_OF_DAMAGE_CONTAINER: "estimate-creation/image-of-damage-container",
    ESTIMATION_DONE_BY: "estimate-creation/repair-staff",
    DEPOT_CONTAINER: "estimate-creation/view-pending-estimation-detail",
    ADD_DEPOT_CONTAINER: "estimate-creation/new-estimate",
    ESTIMATION_STATUS: "estimate-creation/lov-detail",
    SCREEN_ESTIMATE_STATUS: "estimate-creation/estimate-screen-status",
    SCREEN_ESTIMATE_STATUS_ID: "estimate-creation/dashboard-status",
  },
  EXCH_RATE: {
    EXCH_RATE: "exchange-rate",
    CURR_RATE: "exchange-rate/currency-rate",
  },
  GAS_TOOLS: {
    GAS_TOOL: "gas-tool", //{gasToolId}
    GAS_TOOLS: "gas-tool", //{gasToolId}, {gasToolId}/info
    VIEW_GAS_TOOL: "gas-tool/info",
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
    REPAIR_MODE: "repair-mode-code/save-repair-mode-code",
    UPDATE_REPAIR_MODE: "repair-mode-code",
    DELETE_REPAIR_MODE: "repair-mode-code",
    DELETE_REPAIR_MODE_SET: "repair-mode-code/repair-set-item",
    LIST_REPAIR_MODE: "repair-mode-code/repair-set-list",
    VIEW_REPAIR_MODE: "repair-mode-code/repair-mode-code-set-by-id",
    REPAIR_SET_ITEM: "repair-mode-code/repair-set-item-list",
    STOCK_UPLOAD: "stock-upload",
    STOCK_UPLOAD_LIST: "stock-upload",
    ADD_MODE_CODE: "repair-mode-code/save-new-mode-code",
    GET_MODE_CODE_SET_DETAIL: "repair-mode-code/mode-code-set-detail",
    GET_REPAIR_MATERIAL_DETAIL: "repair-mode-code/repair-material-detail",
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
    REPAIR_MAT_COST: "repair-material-code-cost",
    VIEW_REPAIR_MAT_COST: "repair-material-code-cost/repair-material", //{Id}
  },
  REP_STAFF: {
    REPAIR_STAFF: "repair-staff", //{staffId}
    REPAIR_STAFF_LIST: "repair-staff/list",
    VIEW_REPAIR_STAFF: "repair-staff",
    STAFF_CATEGORY: "repair-staff/mnr-staff-category",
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
    GetEstimateForDoNotRepair: "estimate-creation/estimate-for-do-not-repair",
    GetEstimateForPendingForApproval:
      "estimate-creation/estimate-for-pending-for-approval",
    GetEstimateForPendingJobOrder: "estimate-creation/pending-job-order-count",
    GetEstimateForCompletedJobOrder:
      "estimate-creation/completed-job-order-count",
  },

  LOC_CODE: {
    LOCATION: "location-code",
    VIEW_LOCATION: "location-code/location",
    REPAIR_CODDES: "location-code/repair-codes",
    COMPONENT_CODES: "location-code/component-codes",
  },
  CONTRACT: {
    REPAIR_CONTRACT_LIST: "repair-contract",
    REPAIR_CONTRACT: "repair-contract/save-code-contract",
    OPERATOR_CODE_LIST: "repair-contract/operator-code-list",

    PART_CONTRACT_LIST: "part-code/part-list",
    PART_CONTRACT: "part-code/part-contract",
    PARTCONTRACT_CODE_LIST: "part-code/contract-code",
    PARTCONTRACT_CODE: "hour-code/contract-by-id",

    HOUR_CONTRACT_LIST: "hour-code/hr-list",
    HOUR_CONTRACT: "hour-code/hour-contract",
    HOURCONTRACT_CODE_LIST: "hour-code/get-contract-code",
    HOURCONTRACT_CODE: "hour-code/contract-by-id",
  },

  // Reports
  REPORTS: {
    GENERATE: "/api/reports/generate",
    DOWNLOAD: "/api/reports/download",
    LIST: "/api/reports/list",
    FIELD_TYPES: "report-creation/field-types",
    TYPE_LIST: "report-creation/report-type-list",
    SAVE_REPORT_PARAMETERS: "report-creation/SaveReportParameters",
    GET_REPORT_PARAMETERS: "report-creation/GetReportParameters",
    SAVE_REPORT_CONFIG: "report-creation/report-config-save",
    GET_REPORT_CONFIG: "report-creation/report-config-list",
    GET_REPORT_CONFIG_DETAILS: "report-creation/report-config-item",
    DELETE_PARAMETERS: "report-creation/report-parameter",
    DELETE_QUERY: "report-creation/report-quries", //By Nikhil Tembhe
    GET_REPORT_LIST: "report-creation/report-list",
    GET_REPORT_FILETYPE_LIST: "report-creation/report-file-type-list",
    GET_REPORT_PARAM_LIST: "report-creation/report-parameter-list",
    GET_REPORT_QUERYDATA_LIST: "report-creation/query-data-list",
    SAVE_REPORT_CREATION: "report-creation/report-creation-save",
    DOWNLOAD_REPORT: "report-creation/download-report-file",
    GET_REPORT_CREATION: "report-creation/report-creation-item",
  },

  // Settings
  SETTINGS: {
    GET: "/api/settings",
    UPDATE: "/api/settings/update",
  },

  SPAREPARTS_INVENTORY: {
    GETSTCOKINVENTORY: "stock-inventory",
    ADDSTCOKINVENTORY: "stock-inventory/spare-part-save",
    VIEWSTCOKINVENTORY: "stock-inventory/spare-part-item",
    ADDEDITVENDORS: "stock-inventory/add-edit-vendors-details",
    GETVENDORLIST: "stock-inventory/vendors-list",
    ADDEDITPARTS: "stock-inventory/add-edit-parts",
    DELETEVENDORS: "stock-inventory/vendors",
  },

  SPAREPARTS: {
    GETVENDOR: "/spare-parts/vendors",
  },

  SPAREPARTS_INVENTORY_FILES: {
    GETSTCOKINVENTORYFILE: "uploadList",
    UPLOAD_INVENTORY: "spare-part/upload-inventory",
    DOWNLOAD_INVENTORY: "spare-part/spare-part-stock-mapping",
    DOWNLOAD_TEMPLATE: "spare-part/spare-part-stock-list",
    UPLOAD_CHANGE_INVENTORY: "spare-part/upload-status-change",
    VIEWINVENTORY: "spare-part/upload-list",
    STOCK_DETAIL: "spare-part/stock-details",
  },

  INVENTORY_CREDIT: {
    CREDIT_LIST: "spare-part/credit-item",
    DEBIT_LIST: "spare-part/debit-item",
    CREDIT_DEBIT_UPDATE: "spare-part/credit-debit",
  },

  ////////// ViewInventoryMapping ///////////
  // SparePart/inventory

  INVENTORY_MAPPING: {
    SITE_LIST: "spare-part/site",
    OPERATOR_LIST: "spare-part/operator",
    PART_CODE_LIST: "spare-part/partnumber",
    GAS_TYPE_LIST: "spare-part/gas-type",
    PART_NO_DETAILS: "spare-part/partnumber-details",
    STOCK_LIST: "spare-part/stock",
    LIST_STOCK_INVENTORY: "stock-inventory/inventory-mapping-repair-mode-code",
    INVENTORY_MAPPING: "spare-part/list",
    UPDATE_STOCK_UPLOAD: "spare-part/inventory-mapping",
    VIEW_INVENTORY_MAPPING: "spare-part/inventory",
    STOCK_UPLOAD: "spare-part/inventory-stock-upload",
    DELETE_STOCK_INVENTORY: "spare-part/inventory-detail-status-change",
    EDIT_SPAREPART_MAPPING: "spare-part/inventory/inventoryId",
    DELETE_INVENTORY_MAPPING: "spare-part/inventory/mappingId",
  },

  ESTIMATION_CREATION: {
    LOCATION_CODE: "estimate-creation/location-code",
    COMPONENT_CODE: "estimate-creation/component-code-list",
    DAMAGE_TYPE: "estimate-creation/damage-type",
    REPAIR_TYPE: "estimate-creation/repair-type-item",
    RESPONSIBLE_TYPE: "estimate-creation/lov-detail",
    UOM: "estimate-creation/estimationuom",
    REPAIRMODE_CODE: "estimate-creation/repair-set-item",
    PARTCODE: "estimate-creation/part-code",
    PARTNUMBERUOM: "estimate-creation/partuom",
    MAX_QTY: "estimate-creation/bind-selected-partqty",
    REPAIR_SETITEM_DETAILS: "estimate-creation/repair-set-item-details",
    MANUFACTURE_NAME: "estimate-creation/manufacture-name",
    DELETE_ESTIMATE: "pending-approval/estimate-details",
    PRINT_ESTIMATE: "pending-approval/print-estimate",
    PRINT_WORKORDER:
      "pending-approval/print-estimate-pending-work-order-details",

    STOCKPART_MAPPING:
      "estimate-creation/check-stock-partnumber-mapped-against-partnumber",
    CURRENCY_LIST: "estimate-creation/currency-list",
  },

  ESTIMATION_APPROVAL: {
    GET_ESTIMATE_BY_ID: "pending-approval",
    UPDATE_ESTIMATE: "pending-estimate-approval/status",
    DELETE_ESTIMATE: "pending-estimate-approval/estimate",
    EmailApproval_DATA: "pending-estimate-approval/repair-set-details",
    EmailApproval: "pending-estimate-approval/emailapproval",
    ESTIMATE_APPROVE_STATUS: "estimate-creation/estimate-status",
  },

  WORKJOBORDER: {
    GET_WORKORDERDATA: "pending-estimate-approval/pending-work-order-details",
    GET_JOBORDERDATA: "pending-estimate-approval/pending-job-order-details",
    GET_STAFFDETAILS: "pending-estimate-approval/staff-details",
    UPDATE_JOBORDER: "pending-estimate-approval/assign-job-order-to-staff",
    DELETE_JOBORDER: "pending-job-order-completion/job-order",
    DELETE_WORKORDER: "pending-estimate-approval/work-order-estimate",
    ApprovePendingEstimateWO: "pending-estimate-approval/sp-detail",
    REASSIGNWORKORDER: "pending-job-order-completion/re-assign-job-order",
    UPDATE_CONSUMED_ISSUANCE: "pending-job-order-completion/consumed-issuance",
  },

  CLOUSER: {
    PENDINGJOBOREDER_LIST: "pending-job-order-completion",
    REASSIGNJOBOREDER_LIST:
      "pending-job-order-completion/re-assign-job-order-detail",
    TIMESHEET_LIST: "pending-job-order-completion/timesheet-list",
    COMPLETEJOBOREDER: "pending-job-order-completion/complete-job-order",
    INSERTTIMESHEET: "pending-job-order-completion/insert-timesheet",
    GETREASSIGNSTAFFNAME: "pending-job-order-completion/assigned-staff-name",
  },

  LOGS: {
    ERRORLOG_LIST: "audit-log-list/error-logs",
    AUDITLOG_LIST: "audit-log-list/items",
    TABLE_NAME: "audit-log-list/table-names",
    USER_NAVIGATION: "audit-log-list/user-navigation",
    LOG_NAVIGATION: "audit-log-list/save-user-navigation",
    USER_LIST: "audit-log-list/user-names",
  },
};
