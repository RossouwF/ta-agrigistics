export type TTaskStatus =
  | 'Task 1'
  | 'Task 2'
  | 'Task 3'
  | 'Task 4'
  | 'Task 5'
  | 'Task 6'
  | 'Task 7'
  | 'Task 8'
  | 'Task 9'
  | 'Task 10'
  | 'Driving'
  | 'Cutting'
  | 'Drafting'
  | 'Review'
  | 'QA'
  | 'Admin'

export type TTaskGroup = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

//#region INTERFACE ITask
export interface ITask {
  icons: string[],
  id: string
  name: TTaskStatus
  description: string
  type: TTaskGroup
  qty: number
  rate: number
  actions?: string[]
}

//#endregion

//#region interface ITaskColumn
export interface ITaskColumn<T> {
  property: keyof T;
  display: string;
  enabled: boolean;
  align: 'right' | 'left';
  currency?: boolean;
}

export const TASK_COLUMN_DEFAULTS: ITaskColumn<ITask>[] = [
  {display: '', enabled: true, property: 'icons', align: 'left'},
  {display: '', enabled: false, property: 'id', align: 'left'},
  {display: 'Name', enabled: true, property: 'name', align: 'left'},
  {display: 'Description', enabled: true, property: 'description', align: 'left'},
  {display: 'Type', enabled: true, property: 'type', align: 'left'},
  {display: 'Quantity', enabled: true, property: 'qty', align: 'left'},
  {display: 'Rate', enabled: true, property: 'rate', align: 'right', currency: true},
  {display: '', enabled: true, property: 'actions', align: 'left'},
];

//#endregion
