//#region INTERFACE IEarnings
export interface IEarnings {
  totalEarnings: number
  totalDeductions: number
  netTotal: number
}

//#endregion

//#region INTERFACE ITaxOverview
export interface ITaxOverview {
  uif: number
  paye: number
  total: number
}

//#endregion

//#region INTERFACE ITaxOverview
export interface IOverviewLine {
  desc: string;
  value: number;
  icon: string;
  colourClass: string;
}

//#endregion

//#region INTERFACE IEmployee
export interface IEmployee {
  id: string
  name: string
  role: string
  department: string
  number?: string
  earnings?: IEarnings
  tax?: ITaxOverview
}

//#endregion
