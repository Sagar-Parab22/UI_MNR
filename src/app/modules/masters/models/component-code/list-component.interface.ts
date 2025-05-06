export interface Component {
  code: string;
  name: string;
  longName: string;
 // frName: string;
  active: string;
 // mapComponentCode: string;
 // repairItemMapping: string;
}

export interface ComponentResponse {
  id: number;
  code: string;
  name: string;
  longName: string;
  isActive: boolean;
  crtByTokenID: number;

}
