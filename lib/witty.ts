export function pickResponse(
  pool: string[],
  lastIndex: number | null,
  rand: () => number = Math.random
): { index: number; text: string } {
  if (pool.length === 0) throw new Error("witty pool is empty");
  if (pool.length === 1) return { index: 0, text: pool[0] };
  let index = Math.floor(rand() * pool.length);
  if (index === lastIndex) index = (index + 1) % pool.length;
  return { index, text: pool[index] };
}
