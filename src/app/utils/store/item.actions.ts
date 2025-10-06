import {IItem} from '../models';
import {createActionGroup, emptyProps, props} from '@ngrx/store';

export const ItemActions = createActionGroup({
  source: 'Item',
  events: {
    'Load': emptyProps(),
    'Load Success': props<{ items: IItem[] }>(),
    'Load Failure': props<{ error: unknown }>(),
    'Set Query': props<{ query: string }>(),
    'Set Sort': props<{ active: string }>(),
    'Select': props<{ id: string | null }>(),
  }
})
