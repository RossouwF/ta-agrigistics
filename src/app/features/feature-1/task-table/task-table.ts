import {Component, inject, Input, signal} from '@angular/core';
import {ITask, TASK_COLUMN_DEFAULTS} from '../../../utils/models';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {SharedTable} from '../../../shared/components/shared-table/shared-table';
import {Store} from '@ngrx/store';
import {ItemActions} from '../../../utils/store/item.actions';

@Component({
  selector: 'app-task-table',
  imports: [LucideAngularModule, SharedTable],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss'
})
export class TaskTable {

  @Input() data!: ITask[];
  @Input() sort!: { active: string, direction: 'asc' | 'desc' };

  readonly query = signal('');
  taskColumns = [...TASK_COLUMN_DEFAULTS];

  private store = inject(Store);

  onInput(search: string) {
    this.query.set(search);
    this.store.dispatch(ItemActions.setQuery({query: search}));
  }

}
