export const compareJson = async (actual: unknown, expected: unknown) =>
  JSON.stringify(expected) === JSON.stringify(actual);
