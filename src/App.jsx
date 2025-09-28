import React, { useState } from 'react';
import { Github, Search, Star, Users } from 'lucide-react';
import Input from './components/Input';
import Button from './components/Button';
import Card from './components/Card';
import Alert from './components/Alert';
import Spinner from './components/Spinner';
import RepoTable from './components/RepoTable';
import { useGitHubAPI } from './hooks/useGitHubAPI';

function App() {
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [userData, setUserData] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [showTokenInput, setShowTokenInput] = useState(false);

  const { fetchUserRepos, loading, error, clearError } = useGitHubAPI();

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      return;
    }

    clearError();

    try {
      const result = await fetchUserRepos(username.trim(), token.trim() || null);
      setUserData(result.user);
      setRepositories(result.repositories);
    } catch (err) {
      // Error is handled by the hook
      setUserData(null);
      setRepositories([]);
    }
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    if (error) clearError();
  };

  return (
    <div className="min-h-screen bg-custom-bg">
      {/* Header */}
      <header className="bg-white shadow-custom-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Github className="h-8 w-8 text-custom-accent" />
            <div>
              <h1 className="text-3xl font-bold text-custom-primary">GitHub Star Miner</h1>
              <p className="text-custom-muted mt-1">Uncover your most starred GitHub projects with insightful analytics</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Section */}
        <Card className="mb-8">
          <div className="p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-custom-primary mb-2">
                  GitHub Username
                </label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter GitHub username (e.g., octocat)"
                  value={username}
                  onChange={handleUsernameChange}
                />
              </div>

              {/* Optional Token Input */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowTokenInput(!showTokenInput)}
                  className="text-sm text-custom-accent hover:text-blue-700 underline"
                >
                  {showTokenInput ? 'Hide' : 'Show'} optional Personal Access Token (for higher rate limits)
                </button>
                
                {showTokenInput && (
                  <div className="mt-2">
                    <Input
                      type="password"
                      placeholder="GitHub Personal Access Token (optional)"
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                    />
                    <p className="text-xs text-custom-muted mt-1">
                      Helps avoid rate limits. Create one at: github.com/settings/tokens
                    </p>
                  </div>
                )}
              </div>

              <Button 
                type="submit" 
                disabled={loading || !username.trim()}
                className="w-full sm:w-auto flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Spinner size="small" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    Get My Stars
                  </>
                )}
              </Button>
            </form>
          </div>
        </Card>

        {/* Error Display */}
        {error && (
          <div className="mb-8">
            <Alert variant="destructive">
              {error}
            </Alert>
          </div>
        )}

        {/* User Info */}
        {userData && (
          <Card className="mb-8">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={userData.avatar_url}
                  alt={`${userData.login}'s avatar`}
                  className="w-16 h-16 rounded-full"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-custom-primary">
                    {userData.name || userData.login}
                  </h2>
                  <p className="text-custom-muted">@{userData.login}</p>
                  {userData.bio && (
                    <p className="text-sm text-custom-muted mt-1">{userData.bio}</p>
                  )}
                </div>
                <div className="flex gap-4 text-sm text-custom-muted">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{userData.followers} followers</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    <span>{userData.public_repos} repos</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Results Table */}
        {repositories.length > 0 && (
          <RepoTable repositories={repositories} />
        )}

        {/* No Results Message */}
        {userData && repositories.length === 0 && !loading && (
          <Card>
            <div className="p-8 text-center">
              <Star className="h-12 w-12 text-custom-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-custom-primary mb-2">No Starred Repositories</h3>
              <p className="text-custom-muted">
                This user doesn't have any public repositories with stars yet.
              </p>
            </div>
          </Card>
        )}

        {/* Usage Instructions */}
        {!userData && !loading && (
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-custom-primary mb-4">How to Use</h3>
              <div className="space-y-3 text-sm text-custom-muted">
                <p>1. Enter any GitHub username in the search field above</p>
                <p>2. Optionally provide a Personal Access Token for higher API rate limits</p>
                <p>3. Click "Get My Stars" to view their top 5 most starred repositories</p>
                <p>4. View detailed information including star count, forks, and direct links to repositories</p>
              </div>
              
              <div className="mt-6 p-4 bg-custom-surface rounded-custom-md">
                <h4 className="font-medium text-custom-primary mb-2">API Best Practices</h4>
                <div className="text-sm text-custom-muted space-y-1">
                  <p>• Uses GitHub REST API v3 with proper error handling</p>
                  <p>• Supports pagination for users with many repositories</p>
                  <p>• Rate limit aware with optional authentication</p>
                  <p>• Client-side sorting by star count for accurate results</p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-custom-muted">
            Built with React + GitHub API. 
            <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer" className="text-custom-accent hover:underline ml-1">
              API Documentation
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;