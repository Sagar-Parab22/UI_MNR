export interface Component {
  code: string;
  name: string;
  longName: string;
 // frName: string;
 IsActive: string;
 // mapComponentCode: string;
 // repairItemMapping: string;
}

export interface ComponentResponse {
  id: number;
  code: string;
  name: string;
  longName: string;
  IsActive: boolean;
  crtByTokenID: number;

}
