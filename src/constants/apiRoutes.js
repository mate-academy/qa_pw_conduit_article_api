export const ROOT = 'api';

export const ROUTES = {
  user: `${ROOT}/user`,
  articles: `${ROOT}/articles`,
  article: slug => `${ROOT}/articles/${slug}`,
  users: {
    index: `${ROOT}/users`,
    login: `${ROOT}/users/login`,
  },
  profiles: username => ({
    index: `${ROOT}/profiles/${username}`,
    follow: `${ROOT}/profiles/${username}/follow`,
  }),
};
