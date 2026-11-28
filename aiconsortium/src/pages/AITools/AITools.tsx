import React, { useState } from 'react';
import './AITools.css';
import { aiToolsData, aiToolsCategories } from '../../data/aitools';

const AITools: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredTools = aiToolsData.filter(tool => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.access.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || tool.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getAccessBadgeClass = (access: string) => {
    const lower = access.toLowerCase();
    if (lower.includes('open source')) return 'access-badge badge-open-source';
    if (lower === 'free') return 'access-badge badge-free';
    if (lower.includes('limited')) return 'access-badge badge-limited';
    return 'access-badge badge-free-tier';
  };

  return (
    <div className="aitools-main-container">
      {/* Hero Header Section */}
      <section className="aitools-hero-section">
        <div className="aitools-hero-content">
          <h1 className="aitools-hero-title">Explore Free AI Tools</h1>
          <p className="aitools-hero-subtitle">
            Curated directory of platforms for education, research, development & creativity
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="aitools-content-wrapper">
        {/* Intro Banner */}
        <div className="aitools-intro-card">
          <div className="aitools-intro-icon">💡</div>
          <p className="aitools-intro-text">
            This directory presents a curated collection of artificial intelligence tools that can support teaching, learning, research, software development, design and content creation. The listed platforms offer free access, an open-source edition or a limited free plan. Users are advised to verify the current usage limits, licensing conditions and privacy policies before uploading institutional, confidential, personal or unpublished information.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="aitools-filter-bar">
          <div className="aitools-search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="aitools-search-input"
              placeholder="Search AI tools by name, description, or access..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="aitools-clear-search"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="aitools-category-pills">
            <button
              className={`category-pill ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All Categories ({aiToolsData.length})
            </button>
            {aiToolsCategories.map(cat => {
              const count = aiToolsData.filter(t => t.category === cat).length;
              return (
                <button
                  key={cat}
                  className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Tool Categories & Grid */}
        <div className="aitools-sections-container">
          {aiToolsCategories.map(category => {
            if (selectedCategory !== 'All' && selectedCategory !== category) {
              return null;
            }

            const categoryTools = filteredTools.filter(
              tool => tool.category === category
            );

            if (categoryTools.length === 0 && searchTerm) {
              return null;
            }

            return (
              <section key={category} className="aitools-category-section">
                <div className="category-header">
                  <h2 className="category-title">{category}</h2>
                  <span className="category-count">{categoryTools.length} Tools</span>
                </div>

                <div className="aitools-grid">
                  {categoryTools.map(tool => (
                    <div key={tool.id} className="aitool-card">
                      <div className="aitool-card-header">
                        <h3 className="aitool-name">
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="aitool-link"
                          >
                            {tool.name}
                            <span className="external-link-icon" aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        </h3>
                        <span className={getAccessBadgeClass(tool.access)}>
                          {tool.access}
                        </span>
                      </div>
                      <p className="aitool-description">{tool.description}</p>
                      <div className="aitool-card-footer">
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="visit-button"
                        >
                          Visit Platform
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          {filteredTools.length === 0 && (
            <div className="aitools-no-results">
              <div className="no-results-icon">🔎</div>
              <h3>No AI tools found</h3>
              <p>No tools matched your search for "{searchTerm}". Try another keyword or clear filters.</p>
              <button
                className="reset-filters-btn"
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Disclaimer Callout Box */}
        <div className="aitools-disclaimer-card">
          <div className="disclaimer-header">
            <span className="disclaimer-icon">⚠️</span>
            <h3 className="disclaimer-title">Directory Disclaimer</h3>
          </div>
          <p className="disclaimer-text">
            Disclaimer: The PSG AI Consortium provides these links for educational and informational purposes. Inclusion in this directory does not constitute institutional endorsement or certification. Features, pricing, free-usage limits, data policies and availability are determined by the respective service providers and may change without notice. AI-generated outputs should be independently reviewed for accuracy, copyright, privacy, bias and academic integrity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AITools;
