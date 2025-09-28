import React from 'react';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import Card from './Card';

const RepoTable = ({ repositories }) => {
  if (!repositories || repositories.length === 0) {
    return null;
  }

  return (
    <Card className="overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-custom-primary mb-4">
          Top {repositories.length} Most Starred Repositories
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-medium text-custom-muted">Repository</th>
                <th className="text-left py-3 px-2 font-medium text-custom-muted hidden sm:table-cell">Description</th>
                <th className="text-right py-3 px-2 font-medium text-custom-muted">Stars</th>
                <th className="text-right py-3 px-2 font-medium text-custom-muted hidden md:table-cell">Forks</th>
                <th className="text-center py-3 px-2 font-medium text-custom-muted">Link</th>
              </tr>
            </thead>
            <tbody>
              {repositories.map((repo, index) => (
                <tr key={repo.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-2">
                    <div className="flex flex-col">
                      <span className="font-medium text-custom-primary">{repo.name}</span>
                      <span className="text-sm text-custom-muted sm:hidden mt-1 truncate max-w-48">
                        {repo.description || 'No description'}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-2 hidden sm:table-cell">
                    <span className="text-sm text-custom-muted">
                      {repo.description || 'No description available'}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium">{repo.stargazers_count.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-right hidden md:table-cell">
                    <div className="flex items-center justify-end gap-1">
                      <GitFork className="h-4 w-4 text-custom-muted" />
                      <span>{repo.forks_count.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2 rounded-custom-sm hover:bg-gray-200 transition-colors"
                      title="View on GitHub"
                    >
                      <ExternalLink className="h-4 w-4 text-custom-muted" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  );
};

export default RepoTable;