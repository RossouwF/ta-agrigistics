# 4. Data Models

## Source of Truth
Models are defined under `src/app/utils/models/` and re-exported via `index.ts`.

### src/app/utils/models/employee.ts
**IEarnings**
```
totalEarnings: number
  totalDeductions: number
  netTotal: number
```
**ITaxOverview**
```
uif: number
  paye: number
  total: number
```
**IOverviewLine**
```
desc: string;
  value: number;
  icon: string;
  colourClass: string;
```
**IEmployee**
```
id: string
  name: string
  role: string
  department: string
  number?: string
  earnings?: IEarnings
  tax?: ITaxOverview
```

### src/app/utils/models/task.ts
**ITask**
```
icons: string[],
  id: string
  name: TTaskStatus
  description: string
  type: TTaskGroup
  qty: number
  rate: number
  actions?: string[]
```
**TTaskStatus**
```
| 'Task 1'
  | 'Task 2'
  | 'Task 3'
  | 'Task 4'
  | 'Task 5'
  | 'Task 6'
  | 'Task 7'
  | 'Task 8'
  | 'Task 9'
  | 'Task 10'
  | 'Driving'
  | 'Cutting'
  | 'Drafting'
  | 'Review'
  | 'QA'
  | 'Admin'

export type TTaskGroup = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
```

### src/app/utils/models/item.ts
**IItem**
```
employee: IEmployee
  tasks: ITask[]
```

### src/app/utils/models/routing.ts
**INavigation**
```
enabled: boolean;
  icon: string;
  title: string;
  url: string;
```

## Import Hub
```
export * from './employee';
export * from './item';
export * from './routing';
export * from './task';
```

[← Back: Architecture](./3-Architecture.md) • [Next → State Management](./5-StateManagement.md)
