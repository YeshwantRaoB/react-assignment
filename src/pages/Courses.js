import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Star, ChevronDown, ChevronUp } from 'lucide-react';
import './Courses.css';

const Courses = () => {
  const [expandedCourse, setExpandedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      title: 'Advanced Web Development',
      code: 'CS 401',
      instructor: 'Dr. Sarah Johnson',
      credits: 3,
      progress: 75,
      grade: 'A-',
      schedule: 'MWF 10:00-11:00',
      description: 'Learn modern web technologies including React, Node.js, and cloud deployment.',
      assignments: [
        { name: 'React Portfolio Project', due: 'Dec 15', status: 'completed' },
        { name: 'API Integration Assignment', due: 'Dec 20', status: 'pending' },
        { name: 'Final Project', due: 'Jan 10', status: 'pending' }
      ]
    },
    {
      id: 2,
      title: 'Data Structures & Algorithms',
      code: 'CS 350',
      instructor: 'Prof. Michael Chen',
      credits: 4,
      progress: 60,
      grade: 'B+',
      schedule: 'TTh 2:00-3:30',
      description: 'Comprehensive study of fundamental data structures and algorithmic techniques.',
      assignments: [
        { name: 'Sorting Algorithms Implementation', due: 'Dec 12', status: 'completed' },
        { name: 'Graph Theory Project', due: 'Dec 18', status: 'in-progress' },
        { name: 'Final Exam', due: 'Dec 22', status: 'pending' }
      ]
    },
    {
      id: 3,
      title: 'Machine Learning Fundamentals',
      code: 'CS 420',
      instructor: 'Dr. Emily Rodriguez',
      credits: 3,
      progress: 45,
      grade: 'A',
      schedule: 'MWF 1:00-2:00',
      description: 'Introduction to machine learning concepts, algorithms, and practical applications.',
      assignments: [
        { name: 'Neural Network Implementation', due: 'Dec 16', status: 'pending' },
        { name: 'Kaggle Competition', due: 'Dec 25', status: 'pending' },
        { name: 'Research Paper Review', due: 'Jan 5', status: 'pending' }
      ]
    },
    {
      id: 4,
      title: 'Database Systems',
      code: 'CS 380',
      instructor: 'Prof. David Kim',
      credits: 3,
      progress: 80,
      grade: 'A',
      schedule: 'TTh 11:00-12:30',
      description: 'Design and implementation of database systems, SQL, and NoSQL technologies.',
      assignments: [
        { name: 'Database Design Project', due: 'Dec 14', status: 'completed' },
        { name: 'SQL Optimization Lab', due: 'Dec 19', status: 'completed' },
        { name: 'Final Database Project', due: 'Jan 8', status: 'pending' }
      ]
    }
  ];

  const toggleCourse = (courseId) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'var(--success-color)';
      case 'in-progress': return 'var(--warning-color)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="courses">
      <motion.div
        className="courses-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>My Courses</h1>
        <p>Track your academic progress and manage assignments</p>
      </motion.div>

      <div className="courses-grid">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            className="course-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="course-header" onClick={() => toggleCourse(course.id)}>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p className="course-code">{course.code}</p>
                <p className="course-instructor">{course.instructor}</p>
              </div>
              <div className="course-stats">
                <div className="stat-item">
                  <BookOpen size={16} />
                  <span>{course.credits} credits</span>
                </div>
                <div className="stat-item">
                  <Clock size={16} />
                  <span>{course.schedule}</span>
                </div>
                <div className="stat-item">
                  <Star size={16} />
                  <span>{course.grade}</span>
                </div>
              </div>
              <button className="expand-btn">
                {expandedCourse === course.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>

            <div className="progress-section">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              <span className="progress-text">{course.progress}% complete</span>
            </div>

            {expandedCourse === course.id && (
              <motion.div
                className="course-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="course-description">{course.description}</p>

                <div className="assignments-section">
                  <h4>Assignments</h4>
                  <div className="assignments-list">
                    {course.assignments.map((assignment, idx) => (
                      <div key={idx} className="assignment-item">
                        <div className="assignment-info">
                          <span className="assignment-name">{assignment.name}</span>
                          <span className="assignment-due">Due: {assignment.due}</span>
                        </div>
                        <div
                          className="assignment-status"
                          style={{ backgroundColor: getStatusColor(assignment.status) }}
                        >
                          {assignment.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;