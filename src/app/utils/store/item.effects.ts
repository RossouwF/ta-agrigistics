import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ItemActions} from './item.actions';
import {catchError, map, of, switchMap} from 'rxjs';
import {IItem} from '../models';
import {ItemService} from '../services/item-service';

@Injectable()
export class ItemEffects {

  private readonly actions$ = inject(Actions);
  private readonly itemService = inject(ItemService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemActions.load),
      switchMap(() =>
        this.itemService.loadMock().pipe(
          map((items: IItem[]) => ItemActions.loadSuccess({items})),
          catchError(error => of(ItemActions.loadFailure({error})))
        )
      )
    )
  )

}
