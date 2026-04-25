export type ResourceStatus = 'loading' | 'success' | 'empty' | 'error';

export type ResourceState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'empty' }
  | { status: 'error'; message: string };

export function loadingState<T>(): ResourceState<T> {
  return { status: 'loading' };
}

export function successState<T>(data: T): ResourceState<T> {
  return { status: 'success', data };
}

export function emptyState<T>(): ResourceState<T> {
  return { status: 'empty' };
}

export function errorState<T>(message: string): ResourceState<T> {
  return { status: 'error', message };
}
