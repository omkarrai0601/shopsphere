export type Paginated<K extends string, T> = Record<K, T[]> & {
  // An object with key K, whose value is a list of T
  total: number; // how many items exist in total
  skip: number; // how many were skipped
  limit: number; // how many came back in this page
};
