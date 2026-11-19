export function numIslands(grid: readonly (readonly string[])[]): number {
  const rows = grid.length;
  const cols = rows ? grid[0]!.length : 0;
  const seen = Array.from({ length: rows }, () => new Array<boolean>(cols).fill(false));
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r]![c] !== "1" || seen[r]![c]) continue;
      count++;
      const stack: [number, number][] = [[r, c]];
      seen[r]![c] = true;
      while (stack.length) {
        const [y, x] = stack.pop()!;
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const ny = y + dy;
          const nx = x + dx;
          if (ny < 0 || nx < 0 || ny >= rows || nx >= cols) continue;
          if (grid[ny]![nx] !== "1" || seen[ny]![nx]) continue;
          seen[ny]![nx] = true;
          stack.push([ny, nx]);
        }
      }
    }
  }
  return count;
}
