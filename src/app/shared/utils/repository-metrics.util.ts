export interface RepositoryForkOptions {
  minimum?: number;
  ratio?: number;
}

export function calculateRepositoryForks(
  stars: number,
  options: RepositoryForkOptions = {},
): number {
  const { minimum = 4, ratio = 0.28 } = options;
  return Math.max(minimum, Math.round(stars * ratio));
}
