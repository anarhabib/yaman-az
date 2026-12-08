export const pageSize = 30;

export function readPage(value: unknown) {
  const page = Number(value);

  return Number.isInteger(page) && page > 1 && page < 10_000 ? page : 1;
}

// One row more than a page shows whether there is a next page.
export function pageRange(page: number) {
  const from = (page - 1) * pageSize;

  return [from, from + pageSize] as const;
}
