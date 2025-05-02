export const API_URLS = {
    // Authentication
    AUTH: {
        LOGIN: '/api/auth/login',
        LOGOUT: '/api/auth/logout',
        REGISTER: '/api/auth/register',
        RESET:'/api/auth/reset-password',
        FORGOT_PASSWORD: '/api/auth/forgot-password', 
    },

    APRV_PND_EST_WO:{
        CONDITION_CODE:'condition-codes',
        QUALITY_CODE:'quality-codes',
        JOB_ORDERS:'job-orders/pending',
        WORK_ORDERS:'work-orders/pending',
        JO_ESTIMATE:'job-estimates',
        WO_ESTIMATE:'work-estimates',
        
    },
    CITY:{
        CITY:'city',
    },
    COUNTRY:{
        COUNTRY:'country',
    },
    CURRENCY:{
        CURRENCY:'currency', 
    },
    COMPO_CODE:{
        COMPONENTS:'ComponentCode',
        LIST_COMPONENTS:'ComponentCode', //{Camponent list},/info
    },
    EDI_CONFIG:{
        EDI_CONFIG:'edi-configs/item',
        OPERATOR_EDI:'operator-edi',
    },
    EST_UNB_RES_QTY:{
        CONDITION_CODE:'condition-code',
        QUALITY_CODE:'quality-code',
        EST_JOB:'estimate-job',
        JOB_ASSIGN:'job-assignment',
        JOB_ASSIGN_BULK:'job-assignment/bulk',
        UNBLOCK_ISS:'unblock-issuance',
    },
    EST_CREATE:{
        CONDITION_CODE:'condition-code',
        QUALITY_CODE:'quality-code',
        ESTIMATES:'estimate', //{estimateId}
        OPERATORS:'operators',
        ESTIMATIONS:'estimations', //{estimateId}/image,{estimateId}/damage-container-image
        UOM_PARTS:'units-of-measure/parts',
        UOM_EST:'units-of-measure/estimations',
        GRADES:'grades',
        REPAIR_STAFF:'repair-staff',
        REPAIR_SETS:'repair-sets',
        ISO_SIZE_TYPES:'iso-size-types',
        LOV:'lov',
        MANUFACTURER:'manufacturer',
        CURRENCY_DMS:'currency/dm',
        ISOS:'isos',

    },
    EXCH_RATE:{
        EXCH_RATE:'exchange-rate',
        CURR_RATE:'currency-rate',
    },
    GAS_TOOLS:{
        GAS_TOOL:'gas-tool', //{gasToolId}
        GAS_TOOLS:'GasTools', //{gasToolId}, {gasToolId}/info
    },
    HR_CODE:{},
    INV_MAP:{
        INV_MAP:'inventory-mapping',//{mappingId}
        REPAIR_SETS:'repair-sets',
        SITES:'sites',
        OPERATOR:'operator',
        PART:'part',//{partId}
        STOCK:'stock',//{stockId},{stockId}/vendors
        VEND_PRICE:'vendor/price',
        SPARE_PARTS_MAP:'spare-part/mapping',
        SPARE_PARTS_STOCK_UPDT:'spare-part/stock-update',
        REPAIR_MODE:'repair-mode',
        STOCK_UPLOAD:'stock-upload',
    },
    LOC_CODE:{
        LOCATION:'location',//{locationId}
    },
    CONTRACT:{
        REPAIR_CONTRACT:'RepairContract/SaveCodeContract',
        PART_CONTRACT:'PartCode/UpdatePartContract',
        HOUR_CONTRACT:'HourCode/UpdateHourContract',
    },
    PART_CODE:{
        PART_CONTRACT:'part-contract',//{partContractId}
    },
    PEND_JOB_ORD_COMP:{
        QLTY_DAMAGE_CODE:'quality-damage-code',
        JOB_ORDERS:'job-orders',
        CONDITION_CODES:'condition-codes',
        QLTY_CODES:'quality-codes',
        TIMESHEETS:'timesheets',
    },
    REP_MAT_CD_COST:{
        REPAIR_MAT_COST:'repair-material-cost',//{Id}

    },
    REP_STAFF:{
        REPAIR_STAFF:'RepairStaff',//{staffId}
    },
    RP_CODE:{
        REPAIR_CONTRACT:'repair-contract',//{contractId}
    },
    

    // User Management
    USER: {
        GET_PROFILE: '/api/users/profile',
        UPDATE_PROFILE: '/api/users/profile',
        CHANGE_PASSWORD: '/api/users/change-password',
    },

    // Dashboard
    DASHBOARD: {
        SUMMARY: '/api/dashboard/summary',
        STATISTICS: '/api/dashboard/statistics',
    },

    // Reports
    REPORTS: {
        GENERATE: '/api/reports/generate',
        DOWNLOAD: '/api/reports/download',
        LIST: '/api/reports/list',
    },

    // Settings
    SETTINGS: {
        GET: '/api/settings',
        UPDATE: '/api/settings/update',
    }
};