# 5. State Management

## Overview
NgRx 20 is used with the modern providers API and a feature keyed as `item`.

## Files
- `src/app/utils/store/item.actions.ts`
- `src/app/utils/store/item.reducer.ts`
- `src/app/utils/store/item.selectors.ts`
- `src/app/utils/store/item.effects.ts`

## Actions (createActionGroup)
Source: `Item`
Events:
- Load Success
- Load Failure
- Set Query
- Set Sort
- Select

## Reducer (createReducer)
Feature name: `item`
Registered via:
```
provideStore(), provideState(itemFeature) // or provideState({ name: 'item', reducer })
```

## Selectors
Exported selectors detected:
- selectItemsWithDerived
- selectSelectedItem
- selectLoadingState
- selectErrorState

Usage as Signals:
```
readonly items = toSignal(this.store.select(selectItemsWithDerived));
readonly selected = toSignal(this.store.select(selectSelectedItem));
```

## Effects
Class detected: `ItemEffects` with `createEffect` streams for loading items and handling success/failure.

[← Back: Data Models](./4-DataModels.md) • [Next → UI / UX](./6-UIUX.md)
