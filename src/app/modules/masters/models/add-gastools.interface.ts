export interface GasTools {
    description: string,
    nsseries: string,
    nPiece: string,
    roleModel: string,
    loud: string,
    controlDate: string,
    dateOfPurchase: string
}

export interface GasToolsResponse {
    id: number;
    description: string;
    nsseries: string;
    nPiece: string;
    roleModel: string;
    loud: string;
    controlDate: string;       // ISO date string
    dateOfPurchase: string;    // ISO date string
    isActive: boolean;
    crtByTokenID: number;
    crtDate: string;           // ISO date string
    mdByTokenID: number;
    mdDate: string;
}