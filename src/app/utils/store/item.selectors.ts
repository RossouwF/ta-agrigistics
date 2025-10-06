import {itemFeature} from './item.reducer';
import {createSelector} from '@ngrx/store';
import {computeEarnings, computeTax} from '../utils/item.utils';
import {IItem} from '../models';

const {
  selectItems,
  selectSelectedId,
  selectLoading,
  selectError
} = itemFeature;

export const selectItemsWithDerived = createSelector(
  selectItems,
  (items: IItem[]) =>
    items.map<IItem>(it => {
      const e = computeEarnings(it)
      const t = computeTax(e, 0.15, 0.8)
      return {
        employee: {...it.employee, earnings: e, tax: t},
        tasks: it.tasks
      }
    })
)

export const selectSelectedItem = createSelector(
  selectItemsWithDerived,
  selectSelectedId,
  (items: IItem[], id: string | null) => (id ? items.find(i => i.employee.id === id) ?? null : null)
)

export const selectLoadingState = selectLoading
export const selectErrorState = selectError
