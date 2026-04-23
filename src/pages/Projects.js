import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const pinnedRepoNames = [
  'Green-commute-planner',
  'job-profile-matcher-kaggle',
  'SMART-RESUME-BUILDER',
  'Task-Manager'
];

function Projects() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    async function loadPinnedRepos() {
      try {
        const responses = await Promise.all(
          pinnedRepoNames.map((repoName) =>
            fetch(`https://api.github.com/repos/PradhamReddy/${repoName}`).then((response) => {
              if (!response.ok) {
                throw new Error('Failed to fetch pinned repositories');
              }
              return response.json();
            })
          )
        );

        setRepos(responses);
        setStatus('success');
      } catch (error) {
        console.error(error);
        setStatus('error');
      }
    }

    loadPinnedRepos();
  }, []);

  return (
    <div className="page-container">
      <motion.section
        className="projects-hero glass-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="eyebrow">Pinned GitHub Repositories</span>
        <h1>Featured Projects</h1>
        <p>
          These cards load your pinned repositories and present them like a real developer
          portfolio. To change which repositories appear, edit the <code>pinnedRepoNames</code>
          array inside <code>src/pages/Projects.js</code>.
        </p>
      </motion.section>

      {status === 'loading' && <p className="status-message">Loading pinned repositories...</p>}
      {status === 'error' && (
        <div className="glass-card status-card">
          <p>
            GitHub data could not be loaded right now. Your pinned repository names are already
            configured, so once the API responds, the cards will appear automatically.
          </p>
        </div>
      )}

      <div className="projects-grid">
        {repos.map((repo, index) => (
          <motion.article
            key={repo.id}
            className="glass-card project-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="project-topline">
              <span className="repo-badge">Pinned Repo</span>
              <span className="repo-language">{repo.language || 'Code Project'}</span>
            </div>

            <h2>{repo.name}</h2>
            <p>
              {repo.description ||
                'This repository is part of my featured work on GitHub and is highlighted on my portfolio.'}
            </p>

            <div className="repo-meta">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              <span>👀 {repo.watchers_count}</span>
            </div>

            <div className="project-actions">
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="primary-btn small-btn">
                View Repository
              </a>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noreferrer" className="secondary-btn small-btn">
                  Live Demo
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
