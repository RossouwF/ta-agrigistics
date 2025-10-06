import {Component, computed, inject} from '@angular/core';
import {Employee} from '../../../shared/components/employee/employee';
import {Overview} from '../../../shared/components/overview/overview';
import {IItem, IOverviewLine, ITask} from '../../../utils/models';
import {Store} from '@ngrx/store';
import {selectItemsWithDerived} from '../../../utils/store/item.selectors';
import {itemFeature} from '../../../utils/store/item.reducer';
import {TaskTable} from '../task-table/task-table';
import {sortBy} from '../../../utils/helpers/task.helpers';

@Component({
  selector: 'app-feature-item-1-container',
  imports: [
    Employee,
    Overview,
    TaskTable
  ],
  templateUrl: './feature-item-1-container.html',
  styleUrl: './feature-item-1-container.scss'
})
export class FeatureItem1Container {

  #earnings: IOverviewLine[] = [];
  #selectedTasks: ITask[] = [];
  #tax: IOverviewLine[] = [];

  private store = inject(Store);

  protected sort = this.store.selectSignal(itemFeature.selectSort);
  private items = this.store.selectSignal(selectItemsWithDerived);
  private selected = this.store.selectSignal(itemFeature.selectSelectedId);
  private search = this.store.selectSignal(itemFeature.selectQuery);

  allItems = computed(() => {
    const items = this.items();
    this.determineOverview(items, this.selected());
    let tasks = items.find((i: IItem) => i.employee.id === this.selected())?.tasks ?? [];
    tasks = this.filterTasks(this.search(), tasks);
    tasks = this.sortTasks(this.sort().active, this.sort().direction, tasks);
    this.tasks = tasks;
    return items;
  });

  //#region EARNINGS Accessors
  get earnings(): IOverviewLine[] {
    return this.#earnings;
  }

  set earnings(value: IOverviewLine[]) {
    this.#earnings = value;
  }

  //#endregion

  //#region TAX Accessors
  get tax(): IOverviewLine[] {
    return this.#tax;
  }

  set tax(value: IOverviewLine[]) {
    this.#tax = value;
  }

  //#endregion

  //#region TASK Accessors
  get tasks(): ITask[] {
    return this.#selectedTasks;
  }

  set tasks(value: ITask[]) {
    this.#selectedTasks = value;
  }

  //#endregion

  determineOverview(items: IItem[], selectedId: string | null): void {
    this.earnings = [];
    this.tax = [];
    const aggregatedEarnings: IOverviewLine[] = [];
    const aggregatedTax: IOverviewLine[] = [];
    if (selectedId) {
      const employee = items.find((i: IItem) => i.employee.id === selectedId)?.employee;
      aggregatedEarnings.push({
        desc: 'Total Earnings',
        value: employee?.earnings?.totalEarnings ?? 0,
        icon: 'trendingUp',
        colourClass: 'icon-green'
      });
      aggregatedEarnings.push({
        desc: 'Total Deductions',
        value: employee?.earnings?.totalDeductions ?? 0,
        icon: 'trendingDown',
        colourClass: 'icon-red'
      });
      aggregatedEarnings.push({
        desc: 'Net Total',
        value: employee?.earnings?.netTotal ?? 0,
        icon: 'landmark',
        colourClass: 'icon-blue'
      });
      aggregatedTax.push({
        desc: 'UIF',
        value: employee?.tax?.uif ?? 0,
        icon: 'ReceiptText',
        colourClass: 'icon-default'
      });
      aggregatedTax.push({
        desc: 'PAYE',
        value: employee?.tax?.paye ?? 0,
        icon: 'banknote',
        colourClass: 'icon-default'
      });
      aggregatedTax.push({
        desc: 'Total',
        value: employee?.tax?.total ?? 0,
        icon: 'squareSigma',
        colourClass: 'icon-default'
      });
      this.earnings = aggregatedEarnings;
      this.tax = aggregatedTax;
    }
  }

  filterTasks(query: string, tasks: ITask[]): ITask[] {
    const q = query.toLowerCase().trim();
    return tasks.filter((task: ITask) => {
      return Object.values(task).some((val) =>
        String(val ?? '')
          .toLowerCase()
          .includes(q)
      );
    });
  }

  sortTasks(property: string, direction: 'asc' | 'desc', tasks: ITask[]): ITask[] {
    return sortBy(tasks, property, direction);
  }

}
