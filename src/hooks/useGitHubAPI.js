import { useState, useCallback } from 'react';

const GITHUB_API_BASE = 'https://api.github.com';

export const useGitHubAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserRepos = useCallback(async (username, token = null) => {
    setLoading(true);
    setError(null);

    try {
      // First, verify the user exists
      const userResponse = await fetch(`${GITHUB_API_BASE}/users/${username}`, {
        headers: token ? { 'Authorization': `token ${token}` } : {}
      });

      if (!userResponse.ok) {
        if (userResponse.status === 404) {
          throw new Error(`User "${username}" not found on GitHub`);
        } else if (userResponse.status === 403) {
          throw new Error('API rate limit exceeded. Please try again later or provide a Personal Access Token.');
        }
        throw new Error(`GitHub API error: ${userResponse.status}`);
      }

      const userData = await userResponse.json();

      // Fetch repositories with pagination
      let allRepos = [];
      let page = 1;
      const perPage = 100;

      while (true) {
        const reposResponse = await fetch(
          `${GITHUB_API_BASE}/users/${username}/repos?per_page=${perPage}&page=${page}&sort=updated`,
          {
            headers: token ? { 'Authorization': `token ${token}` } : {}
          }
        );

        if (!reposResponse.ok) {
          if (reposResponse.status === 403) {
            throw new Error('API rate limit exceeded. Please try again later or provide a Personal Access Token.');
          }
          throw new Error(`Failed to fetch repositories: ${reposResponse.status}`);
        }

        const repos = await reposResponse.json();
        
        if (repos.length === 0) break;
        
        allRepos = [...allRepos, ...repos];
        
        // If we got less than perPage results, we've reached the end
        if (repos.length < perPage) break;
        
        page++;
      }

      // Sort by star count and get top 5
      const topRepos = allRepos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);

      return {
        user: userData,
        repositories: topRepos,
        totalRepos: allRepos.length
      };

    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    fetchUserRepos,
    loading,
    error,
    clearError: () => setError(null)
  };
};