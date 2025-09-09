import axios from 'axios';
const GITHUB_URL = import.meta.env.VITE_GITHUB_URL;

const github = axios.create({
  baseURL: GITHUB_URL,
  headers: { Accept: 'application/vnd.github.v3+json' },
});

// Get search results
export const searchUsers = async (text) => {
  const params = new URLSearchParams({ q: text });
  const response = await github.get(`/search/users?${params}`);
  return response.data.items;
};

// Get user and repos
export const getUserAndRepos = async (login) => {
  const [user, repos] = await Promise.all([
    github.get(`/users/${login}`),
    github.get(`/users/${login}/repos?per_page=100&sort=created:asc`),
  ]);

  return { user: user.data, repos: repos.data };
};
