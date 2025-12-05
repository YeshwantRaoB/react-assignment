import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, ExternalLink, FileText, Video, Book, Code, Calculator } from 'lucide-react';
import './Resources.css';

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'React Documentation',
      description: 'Official React documentation with comprehensive guides and API references.',
      category: 'programming',
      type: 'documentation',
      url: 'https://reactjs.org/docs',
      icon: Code,
      downloads: 1250
    },
    {
      id: 2,
      title: 'Calculus Study Guide',
      description: 'Complete study guide covering limits, derivatives, and integrals with examples.',
      category: 'mathematics',
      type: 'pdf',
      url: '#',
      icon: Calculator,
      downloads: 890
    },
    {
      id: 3,
      title: 'Data Structures & Algorithms',
      description: 'Video lecture series covering fundamental algorithms and data structures.',
      category: 'programming',
      type: 'video',
      url: '#',
      icon: Video,
      downloads: 2100
    },
    {
      id: 4,
      title: 'Literature Analysis Guide',
      description: 'Comprehensive guide for analyzing literary works and writing essays.',
      category: 'literature',
      type: 'pdf',
      url: '#',
      icon: Book,
      downloads: 675
    },
    {
      id: 5,
      title: 'Physics Lab Manual',
      description: 'Step-by-step instructions for physics laboratory experiments.',
      category: 'science',
      type: 'pdf',
      url: '#',
      icon: FileText,
      downloads: 445
    },
    {
      id: 6,
      title: 'History Research Methods',
      description: 'Guide to conducting historical research and academic writing.',
      category: 'history',
      type: 'documentation',
      url: '#',
      icon: Book,
      downloads: 320
    },
    {
      id: 7,
      title: 'Web Development Crash Course',
      description: 'Complete video series covering HTML, CSS, JavaScript, and modern frameworks.',
      category: 'programming',
      type: 'video',
      url: '#',
      icon: Video,
      downloads: 1850
    },
    {
      id: 8,
      title: 'Statistics Formula Sheet',
      description: 'Quick reference guide with essential statistical formulas and concepts.',
      category: 'mathematics',
      type: 'pdf',
      url: '#',
      icon: Calculator,
      downloads: 920
    }
  ];

  const categories = [
    { id: 'all', name: 'All Resources', count: resources.length },
    { id: 'programming', name: 'Programming', count: resources.filter(r => r.category === 'programming').length },
    { id: 'mathematics', name: 'Mathematics', count: resources.filter(r => r.category === 'mathematics').length },
    { id: 'science', name: 'Science', count: resources.filter(r => r.category === 'science').length },
    { id: 'literature', name: 'Literature', count: resources.filter(r => r.category === 'literature').length },
    { id: 'history', name: 'History', count: resources.filter(r => r.category === 'history').length }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeColor = (type) => {
    const colors = {
      pdf: '#ef4444',
      video: '#3b82f6',
      documentation: '#10b981'
    };
    return colors[type] || '#6b7280';
  };

  return (
    <div className="resources">
      <motion.div
        className="resources-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Study Resources</h1>
        <p>Access study materials, guides, and tools to enhance your learning</p>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        className="resources-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
              <span className="count">({category.count})</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Resources Grid */}
      <motion.div
        className="resources-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {filteredResources.map((resource, index) => {
          const Icon = resource.icon;
          return (
            <motion.div
              key={resource.id}
              className="resource-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="resource-header">
                <div className="resource-icon">
                  <Icon size={24} />
                </div>
                <div className="resource-type" style={{ backgroundColor: getTypeColor(resource.type) }}>
                  {resource.type}
                </div>
              </div>

              <div className="resource-content">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <div className="resource-stats">
                  <span className="downloads">
                    <Download size={16} />
                    {resource.downloads} downloads
                  </span>
                  <span className="category">{resource.category}</span>
                </div>
              </div>

              <div className="resource-actions">
                <motion.button
                  className="resource-btn primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open(resource.url, '_blank')}
                >
                  {resource.type === 'video' ? (
                    <>
                      <Video size={18} />
                      Watch
                    </>
                  ) : resource.type === 'pdf' ? (
                    <>
                      <Download size={18} />
                      Download
                    </>
                  ) : (
                    <>
                      <ExternalLink size={18} />
                      View
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {filteredResources.length === 0 && (
        <motion.div
          className="no-resources"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <FileText size={48} />
          <h3>No resources found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </motion.div>
      )}
    </div>
  );
};

export default Resources;