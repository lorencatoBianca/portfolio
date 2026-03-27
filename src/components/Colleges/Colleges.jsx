import React, { useState } from 'react';
import { X, GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { collegeInfo } from '../../datas/collegesData';
import styles from './Colleges.module.css';

const Colleges = () => {
  const [selectedCollege, setSelectedCollege] = useState(null);

  return (
    <section id="college" className={styles.sectionContainer}>
      <h2 className="section-title">Education</h2>
      <p className={styles.introText}>
        My academic journey and the foundation of my engineering principles.
      </p>

      <div className={styles.cardsContainer}>
        {collegeInfo.map((college, index) => (
          <div 
            key={index}
            className={`glass-panel ${styles.collegeCard} ${index === 0 ? styles.firstCard : ''}`}
            onClick={() => setSelectedCollege(college)}
          >
            <div className={styles.collegeIconWrapper}>
              <GraduationCap size={48} color="white" />
            </div>

            <div className={styles.collegeSummary}>
              <h3 className={`gradient-text ${styles.collegeName}`}>{college.name}</h3>
              <p className={styles.collegeDegree}>{college.degree}</p>

              <div className={styles.collegeMeta}>
                <span className={styles.metaItem}><Calendar size={16} /> {college.period}</span>
                <span className={styles.metaItem}><MapPin size={16} /> {college.location}</span>
              </div>
            </div>

            <div className={styles.clickIndicator}>
              View Details
            </div>
          </div>
        ))}
      </div>

      {/* College Info Modal */}
      {selectedCollege && (
        <div className={styles.modalOverlay} onClick={() => setSelectedCollege(null)}>
          <div className={`glass-panel ${styles.modalContent}`} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setSelectedCollege(null)}>
              <X size={24} />
            </button>
            
            <div className={styles.modalHeader}>
              <div className={styles.headerTitle}>
                <GraduationCap size={32} color="var(--purple-light)" />
                <h3>{selectedCollege.name}</h3>
              </div>
              <p className={styles.headerDegree}>{selectedCollege.degree}</p>
              <div className={styles.collegeMeta}>
                <span className={styles.metaItem}><Calendar size={16} /> {selectedCollege.period}</span>
                <span className={styles.metaItem}><MapPin size={16} /> {selectedCollege.location}</span>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={`${styles.modalSection} ${styles.descriptionSection}`}>
                <h4>About</h4>
                <p>{selectedCollege.description}</p>
                {selectedCollege.gpa && (
                  <div className={styles.gpaBadge}>
                    <Award size={18} color="var(--purple-light)" />
                    <span>{selectedCollege.gpa}</span>
                  </div>
                )}
              </div>

              <div className={styles.modalGrid}>
                <div className={styles.modalSection}>
                  <h4>Key Achievements</h4>
                  <ul className={styles.customList}>
                    {selectedCollege.achievements.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.modalSection}>
                  <h4>Relevant Coursework</h4>
                  <div className={styles.tagsContainer}>
                    {selectedCollege.courses.map((course, index) => (
                      <span key={index} className={styles.tag}>{course}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Colleges;
