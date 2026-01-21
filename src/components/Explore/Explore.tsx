import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { opportunities } from '../../data/opportunities.ts';
import type { Opportunity } from '../../data/opportunities.tsx';
import './Explore.css';

const Explore: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSkillLevel, setSelectedSkillLevel] = useState<string>('All');
  const [activeRole, setActiveRole] = useState<Opportunity | null>(null);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((opportunity: Opportunity) => {
      const matchesSearch = opportunity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           opportunity.summary.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || opportunity.category === selectedCategory;
      const matchesSkillLevel = selectedSkillLevel === 'All' || opportunity.skillLevel === selectedSkillLevel;

      return matchesSearch && matchesCategory && matchesSkillLevel;
    });
  }, [searchTerm, selectedCategory, selectedSkillLevel, opportunities]);

  const categories = ['All', 'Technical', 'Non-Technical'];
  const skillLevels = ['All', 'No Experience', 'Entry', 'Mid', 'Senior'];

  return (
    <div className="explore">
      <div className="explore-header">
        <h1>Explore Opportunities</h1>
        <p>Discover remote work opportunities that match your skills and interests</p>
      </div>

      <div className="filters">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search opportunities..."
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-selects">
          <select
            value={selectedCategory}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map((category: string) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={selectedSkillLevel}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSkillLevel(e.target.value)}
            className="filter-select"
          >
            {skillLevels.map((level: string) => (
              <option key={level} value={level}>
                {level === 'All' ? 'All Levels' : level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="results-count">
        <p>{filteredOpportunities.length} opportunities found</p>
      </div>

      <div className="opportunities-grid">
        {filteredOpportunities.map((opportunity: Opportunity) => (
          <div key={opportunity.id} className="opportunity-card">
            <div className="opportunity-header">
              <h3>{opportunity.title}</h3>
              <span className={`category-badge ${opportunity.category.toLowerCase()}`}>
                {opportunity.category}
              </span>
            </div>

            <div className="opportunity-meta">
              <span className="location">📍 {opportunity.location}</span>
              <span className="type">💼 {opportunity.type}</span>
              <span className="level">🎯 {opportunity.skillLevel} Level</span>
            </div>

            <p className="opportunity-summary">{opportunity.summary}</p>

            <div className="opportunity-details">
              <h4>Key Responsibilities:</h4>
              <ul>
                {opportunity.responsibilities.slice(0, 3).map((responsibility: string, index: number) => (
                  <li key={index}>{responsibility}</li>
                ))}
              </ul>
            </div>

            <button className="btn primary apply-btn" onClick={() => setActiveRole(opportunity)}>
              Learn More
            </button>
          </div>
        ))}
      </div>

      {filteredOpportunities.length === 0 && (
        <div className="no-results">
          <h3>No opportunities found</h3>
          <p>Try adjusting your search criteria or filters</p>
        </div>
      )}

      {activeRole && (
        <div className="drawer-overlay" onClick={() => setActiveRole(null)}>
          <div
            className="drawer"
            onClick={e => e.stopPropagation()}
          >
            <button className="drawer-close" onClick={() => setActiveRole(null)}>
              ×
            </button>

            <h2>{activeRole.title}</h2>
            <p className="drawer-meta">
              {activeRole.location} · {activeRole.type} · {activeRole.skillLevel}
            </p>

            <p className="drawer-description">{activeRole.description}</p>

            <h4>Responsibilities</h4>
            <ul>
              {activeRole.responsibilities.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4>Requirements</h4>
            <ul>
              {activeRole.requirements.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <Link to="/signup" className="btn primary">
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;