import {IEmployee} from './employee'
import {ITask} from './task'

//#region INTERFACE IItem
export interface IItem {
  employee: IEmployee
  tasks: ITask[]
}

//#endregion
