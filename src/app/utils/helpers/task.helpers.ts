// --- Types -------------------------------------------------------------------

export type SortDirection = 'asc' | 'desc';

// --- Helpers -----------------------------------------------------------------

/**
 * Resolve a value from an object using a "a.b.c" path.
 * Returns `undefined` when the path cannot be resolved.
 */
function getByPath(obj: unknown, path: string): unknown {
  if (!path) return obj;
  const parts = path.split('.');
  let cur: unknown = obj;

  for (const key of parts) {
    if (cur == null) return undefined; // null or undefined — bail
    // We can only index into non-null objects
    if (typeof cur === 'object' || typeof cur === 'function') {
      const rec = cur as Record<PropertyKey, unknown>;
      cur = rec[key as PropertyKey];
    } else {
      return undefined;
    }
  }
  return cur;
}

/** Try to coerce to a finite number; return null if not numeric. */
function asNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

/** Try to coerce to a valid epoch ms; return null if not a valid date. */
function asTime(value: unknown): number | null {
  if (value instanceof Date) {
    const t = value.getTime();
    return Number.isNaN(t) ? null : t;
  }
  const t = Date.parse(String(value));
  return Number.isNaN(t) ? null : t;
}

/**
 * Robust comparator for mixed value types:
 * 1) numbers (or numeric strings),
 * 2) dates (Date or parseable string),
 * 3) strings (case-insensitive, numeric-aware),
 * 4) otherwise: stringified fallback.
 */
function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;

  // numbers
  const an = asNumber(a);
  const bn = asNumber(b);
  if (an !== null && bn !== null) return an - bn;

  // dates
  const ad = asTime(a);
  const bd = asTime(b);
  if (ad !== null && bd !== null) return ad - bd;

  // strings (case-insensitive, numeric-aware)
  const sa = String(a);
  const sb = String(b);
  return sa.localeCompare(sb, undefined, {sensitivity: 'base', numeric: true});
}

// --- Public API ---------------------------------------------------------------

/**
 * Generic stable sort for arrays of any type `T`.
 * - `key` can be a dot path like "meta.createdAt" OR a getter function.
 * - `direction` controls ascending/descending.
 * - Returns a new array (non-mutating).
 */
export function sortBy<T>(
  items: readonly T[],
  key: string | ((item: T) => unknown),
  direction: SortDirection = 'asc'
): T[] {
  if (!items || items.length <= 1) return items.slice();
  const sign = direction === 'asc' ? 1 : -1;

  const getter: (item: T) => unknown =
    typeof key === 'function' ? key : (item: T) => getByPath(item, key);

  return items
    .map((t, i) => ({t, i})) // decorate to keep stability
    .sort((A, B) => {
      const av = getter(A.t);
      const bv = getter(B.t);
      const base = compareValues(av, bv);
      if (base !== 0) return sign * base;
      return A.i - B.i; // stable tiebreaker
    })
    .map(x => x.t);
}

// --- Convenience wrapper matching your original signature --------------------

/**
 * Drop-in replacement for your previous `sortTasks` with the same call shape.
 * Keep if you want a named variant; otherwise just use `sortBy`.
 */
export function sortItems<T>(
  property: string,
  direction: SortDirection,
  items: readonly T[]
): T[] {
  return sortBy(items, property, direction);
}
