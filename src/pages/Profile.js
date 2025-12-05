import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Edit3, Save, X, Upload, Award, BookOpen, TrendingUp } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Passionate computer science student with a love for web development and AI.',
    major: 'Computer Science',
    year: 'Junior',
    gpa: '9.47'
  });

  const handleSave = () => {
    // In a real app, this would save to backend
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      bio: 'Passionate computer science student with a love for web development and AI.',
      major: 'Computer Science',
      year: 'Junior',
      gpa: '3.8'
    });
    setIsEditing(false);
  };

  const stats = [
    { icon: BookOpen, label: 'Courses', value: 12, color: 'blue' },
    { icon: Award, label: 'Achievements', value: 8, color: 'gold' },
    { icon: TrendingUp, label: 'GPA', value: formData.gpa, color: 'green' }
  ];

  const achievements = [
    { title: 'Dean\'s List', description: 'Fall 2024', icon: '🏆' },
    { title: 'Hackathon Winner', description: 'TechCrunch Disrupt 2024', icon: '💻' },
    { title: 'Research Assistant', description: 'AI Lab Project', icon: '🔬' },
    { title: 'Volunteer of the Year', description: 'Computer Science Club', icon: '🤝' }
  ];

  return (
    <div className="profile">
      <motion.div
        className="profile-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="profile-avatar-section">
          <div className="avatar-container">
            <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
            {isEditing && (
              <motion.button
                className="avatar-upload-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Upload size={16} />
              </motion.button>
            )}
          </div>
          <div className="profile-info">
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="edit-input name-input"
              />
            ) : (
              <h1>{formData.name}</h1>
            )}
            <p className="profile-role">{formData.major} • {formData.year}</p>
          </div>
        </div>

        <div className="profile-actions">
          {isEditing ? (
            <div className="edit-actions">
              <motion.button
                className="save-btn"
                onClick={handleSave}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Save size={18} />
                Save
              </motion.button>
              <motion.button
                className="cancel-btn"
                onClick={handleCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={18} />
                Cancel
              </motion.button>
            </div>
          ) : (
            <motion.button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Edit3 size={18} />
              Edit Profile
            </motion.button>
          )}
        </div>
      </motion.div>

      <motion.div
        className="stats-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className={`stat-card stat-${stat.color}`}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon size={24} />
              <div className="stat-content">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="profile-content">
        <motion.div
          className="profile-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2>About Me</h2>
          {isEditing ? (
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="edit-textarea"
              rows={4}
            />
          ) : (
            <p className="bio-text">{formData.bio}</p>
          )}
        </motion.div>

        <motion.div
          className="profile-section"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2>Achievements</h2>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className="achievement-card"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-content">
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;