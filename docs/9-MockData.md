# 9. Mock Data

## Purpose
Document the mock data strategy used for demos and local development.

## Location
- Source of truth: `src/app/utils/mock/`
- Screens can import fixtures directly or via a mock service.

## Guidelines
- Keep mock data small and representative.
- Prefer stable IDs and deterministic fields.
- Use model interfaces (`IEmployee`, `ITask`, `IItem`) to type fixtures.

## Example
```ts
import { IEmployee, ITask, IItem } from 'src/app/utils/models';

export const EMPLOYEES: IEmployee[] = [
  { id: 'e-001', name: 'Alicia', surname: 'Ng', role: 'Picker', hourlyRate: 120, department: 'Field', active: true, startDate: new Date('2024-01-12') },
];

export const TASKS: ITask[] = [
  { id: 't-001', title: 'Harvest block A', status: 'open', createdAt: new Date(), dueAt: null },
];

export const ITEMS: IItem[] = [
  { employee: EMPLOYEES[0], tasks: TASKS },
];
```

## Seeds
- Consider adding simple JSON seeds under `src/app/utils/mock/` for quick resets.
