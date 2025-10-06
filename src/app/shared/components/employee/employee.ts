import {Component, inject, Input} from '@angular/core';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {IEmployee, IItem} from '../../../utils/models';
import {Store} from '@ngrx/store';
import {ItemActions} from '../../../utils/store/item.actions';

@Component({
  selector: 'app-employee',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.scss'
})
export class Employee {

  @Input() allItems!: IItem[];

  private store = inject(Store);
  #currentIndex = 0;

  get currentEmp(): IEmployee {
    return this.allItems[this.currentIndex].employee;
  }

  get currentIndex(): number {
    return this.#currentIndex;
  }

  set currentIndex(value: number) {
    this.#currentIndex = value;
  }

  onNextEmpClick(): void {
    const newIndex = this.currentIndex + 1;
    this.currentIndex = newIndex < this.allItems.length ? newIndex : 0;
    this.setSelectedEmployee(this.currentEmp);
  }

  onPreviousEmpClick(): void {
    const newIndex = this.currentIndex - 1;
    this.currentIndex = newIndex > -1 ? newIndex : this.allItems.length - 1;
    this.setSelectedEmployee(this.currentEmp);
  }

  setSelectedEmployee(employee: IEmployee) {
    this.store.dispatch(ItemActions.select({id: employee.id}));
  }

}
