import {ItemActions} from './item.actions';
import {IItem} from '../models';
import {createFeature, createReducer, on} from '@ngrx/store';

export interface IItemState {
  error: unknown | null;
  errorLog: unknown[];
  items: IItem[];
  loading: boolean;
  query: string;
  selectedId: string | null;
  sort: {
    active: string,
    direction: 'asc' | 'desc'
  };
}

const initialState: IItemState = {
  error: null,
  errorLog: [],
  items: [],
  loading: false,
  query: '',
  selectedId: null,
  sort: {
    active: '',
    direction: 'asc'
  },
}

const reducer = createReducer(
  initialState,
  on(ItemActions.load, s => ({...s, loading: true, error: undefined})),
  on(ItemActions.loadSuccess, (s, {items}) => ({...s, loading: false, items, selectedId: items[0].employee?.id})),
  on(ItemActions.loadFailure, (s, {error}) => ({...s, loading: false, error, errorLog: [...s.errorLog, error]})),
  on(ItemActions.setQuery, (s, {query}) => ({...s, query})),
  on(ItemActions.setSort, (s, {active}) => ({
    ...s, sort: {
      active,
      direction: s?.sort?.direction === 'asc' ? 'desc' : 'asc'
    }
  })),
  on(ItemActions.select, (s, {id}) => ({...s, selectedId: id})),
)

export const itemFeature = createFeature({
  name: 'item',
  reducer
})
