import {Component, inject, Input} from '@angular/core';
import {ITask, ITaskColumn} from '../../../utils/models';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {CurrencyZARSpacePipe} from '../../../utils/pipes/currency-space-pipe';
import {Store} from '@ngrx/store';
import {ItemActions} from '../../../utils/store/item.actions';

@Component({
  selector: 'app-shared-table',
  imports: [
    LucideAngularModule,
    CurrencyZARSpacePipe
  ],
  templateUrl: './shared-table.html',
  styleUrl: './shared-table.scss'
})
export class SharedTable {

  @Input() columns!: ITaskColumn<ITask>[];
  @Input() data!: ITask[];
  @Input() sort!: { active: string, direction: 'asc' | 'desc' };

  protected readonly String = String;

  private store = inject(Store);

  onSort(column: string) {
    this.store.dispatch(ItemActions.setSort({active: column}));
  }
}
