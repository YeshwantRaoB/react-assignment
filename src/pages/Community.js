import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ThumbsUp, Share, User, TrendingUp, Users, FileText } from 'lucide-react';
import './Community.css';

const Community = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const posts = [
    {
      id: 1,
      author: 'Alex Chen',
      avatar: 'https://via.placeholder.com/40',
      title: 'Tips for acing the CS midterm?',
      content: 'Hey everyone! I have my CS midterm coming up next week. Any study tips or resources you can share? I\'m struggling with data structures.',
      category: 'academics',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
      isLiked: false
    },
    {
      id: 2,
      author: 'Sarah Johnson',
      avatar: 'https://via.placeholder.com/40',
      title: 'Group study session this weekend?',
      content: 'Anyone interested in organizing a group study session for Calculus II? We could meet at the library on Saturday afternoon.',
      category: 'study-group',
      timestamp: '4 hours ago',
      likes: 15,
      comments: 12,
      isLiked: true
    },
    {
      id: 3,
      author: 'Mike Rodriguez',
      avatar: 'https://via.placeholder.com/40',
      title: 'Found an amazing React tutorial!',
      content: 'Just wanted to share this incredible free React tutorial I found. It covers hooks, context, and advanced patterns. Check it out!',
      category: 'resources',
      timestamp: '6 hours ago',
      likes: 31,
      comments: 5,
      isLiked: false
    },
    {
      id: 4,
      author: 'Emma Wilson',
      avatar: 'https://via.placeholder.com/40',
      title: 'Coffee chat about internships?',
      content: 'I\'m a sophomore looking for internship advice. Would love to chat with upperclassmen about their experiences and tips for applications.',
      category: 'career',
      timestamp: '1 day ago',
      likes: 18,
      comments: 9,
      isLiked: false
    },
    {
      id: 5,
      author: 'David Kim',
      avatar: 'https://via.placeholder.com/40',
      title: 'Lost my notebook in the library 😅',
      content: 'Left my blue notebook in the main library yesterday around 3 PM. It has my Physics notes. If anyone finds it, please let me know!',
      category: 'general',
      timestamp: '1 day ago',
      likes: 7,
      comments: 3,
      isLiked: false
    },
    {
      id: 6,
      author: 'Lisa Park',
      avatar: 'https://via.placeholder.com/40',
      title: 'Book recommendations for Literature class',
      content: 'Our professor assigned "To Kill a Mockingbird" but I\'ve already read it. Any other classic American literature recommendations?',
      category: 'academics',
      timestamp: '2 days ago',
      likes: 22,
      comments: 15,
      isLiked: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', icon: MessageCircle },
    { id: 'academics', name: 'Academics', icon: User },
    { id: 'study-group', name: 'Study Groups', icon: Users },
    { id: 'resources', name: 'Resources', icon: FileText },
    { id: 'career', name: 'Career', icon: TrendingUp },
    { id: 'general', name: 'General', icon: MessageCircle }
  ];

  const filteredPosts = posts
    .filter(post => selectedCategory === 'all' || post.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'latest') return 0; // Already sorted by timestamp
      if (sortBy === 'popular') return b.likes - a.likes;
      return 0;
    });

  const toggleLike = (postId) => {
    // In a real app, this would update the backend
    console.log('Toggling like for post:', postId);
  };

  const getCategoryColor = (category) => {
    const colors = {
      academics: '#3b82f6',
      'study-group': '#10b981',
      resources: '#f59e0b',
      career: '#8b5cf6',
      general: '#6b7280'
    };
    return colors[category] || '#6b7280';
  };

  return (
    <div className="community">
      <motion.div
        className="community-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Student Community</h1>
        <p>Connect, share, and learn together with fellow students</p>
      </motion.div>

      {/* Controls */}
      <motion.div
        className="community-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="category-tabs">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <Icon size={18} />
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="sort-controls">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="latest">Latest</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </motion.div>

      {/* Posts */}
      <motion.div
        className="posts-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {filteredPosts.map((post, index) => (
          <motion.div
            key={post.id}
            className="post-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="post-header">
              <div className="post-author">
                <img src={post.avatar} alt={post.author} className="author-avatar" />
                <div className="author-info">
                  <span className="author-name">{post.author}</span>
                  <span className="post-timestamp">{post.timestamp}</span>
                </div>
              </div>
              <div
                className="post-category-badge"
                style={{ backgroundColor: getCategoryColor(post.category) }}
              >
                {post.category.replace('-', ' ')}
              </div>
            </div>

            <div className="post-content">
              <h3 className="post-title">{post.title}</h3>
              <p className="post-text">{post.content}</p>
            </div>

            <div className="post-actions">
              <button
                className={`action-btn like-btn ${post.isLiked ? 'liked' : ''}`}
                onClick={() => toggleLike(post.id)}
              >
                <ThumbsUp size={18} />
                <span>{post.likes}</span>
              </button>

              <button className="action-btn comment-btn">
                <MessageCircle size={18} />
                <span>{post.comments}</span>
              </button>

              <button className="action-btn share-btn">
                <Share size={18} />
                Share
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredPosts.length === 0 && (
        <motion.div
          className="no-posts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <MessageCircle size={48} />
          <h3>No posts found</h3>
          <p>Try selecting a different category or check back later.</p>
        </motion.div>
      )}
    </div>
  );
};

export default Community;