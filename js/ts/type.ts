/**
 * A utility type that ensures an array contains at least one element of type T.
 * This is useful for type-safe handling of non-empty arrays.
 *
 * @template T - The type of elements in the array
 *
 * @example
 * // Valid usages:
 * const valid1: AtLeastOne<number> = [1];
 * const valid2: AtLeastOne<string> = ['first', 'second'];
 *
 * // Type error - empty array is not allowed:
 * const invalid: AtLeastOne<boolean> = [];
 *
 * @example
 * // Function that requires at least one argument:
 * function requireAtLeastOne<T>(items: AtLeastOne<T>): void {
 *   // items is guaranteed to have at least one element
 *   console.log(items[0]);
 * }
 */
export type AtLeastOne<T> = [T, ...T[]];

export type Nullable<T> = T | null;
