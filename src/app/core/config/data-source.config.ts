export const DATA_SOURCE_CONFIG = {
  requestTimeoutMs: 3000,
  users: {
    remoteUrl:
      'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/users.json',
    mockUrl: '/data/users.mock.json',
  },
  repositories: {
    remoteUrl:
      'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/repositories.json',
    mockUrl: '/data/repositories.mock.json',
  },
} as const;
