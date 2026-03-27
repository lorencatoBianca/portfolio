import React, { useState, forwardRef } from 'react';
import { X, Award, ExternalLink } from 'lucide-react';
import { stackData } from '../../datas/stackDatas';
import '../../index.css'
import styles from './Stack.module.css';

const Stack = forwardRef((props, ref) => {
  const [selectedTech, setSelectedTech] = useState(null);

  const renderCertCard = (cert) => {
    // For database and front basica icons that aren't actual certificates
    if (selectedTech.name === 'Databases' || selectedTech.name === 'Front Basic') {
      return (
        <div key={cert.id} className={`${styles['cert-card']} glass-panel`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', minHeight: '130px' }}>
          <img src={cert.image} alt={cert.title} style={{ width: '45px', height: '45px', marginBottom: '0.75rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' }} />
          <h4 className={styles['panel-title']}>{cert.title}</h4>
        </div>
      );
    }

    // Default certificate rendering
    return (
      <div key={cert.id} className={`${styles['cert-card']} glass-panel`}>
        <div className={styles['cert-image-wrapper']}>
          <img src={cert.image} alt={cert.title} className={styles['cert-image']} />
          <div className={styles['cert-overlay']}>
            <a href={cert.link} target='_blank' rel="noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              <ExternalLink size={16} /> Verify
            </a>
          </div>
        </div>
        <div className={styles['cert-info']}>
          <h4>{cert.title}</h4>
          {cert.flag && <span className={styles['cert-flag']}>{cert.flag}</span>}
          <p className={styles['cert-issuer']}>{cert.issuer}</p>
          <p className={styles['cert-date']}>{cert.date}</p>
        </div>
      </div>
    );
  };

  return (
    <section id="stack" ref={ref} className={styles['stack-section']} style={{ position: 'relative', overflow: 'hidden', scrollMarginTop: '5px' }}>
      <h2 className="section-title"> Skills </h2>
      <p className={styles['stack-description']}>
        I'm passionate about continuous learning in technology. Click on a badge to view my certification for that stack and its related topics.
      </p>

      <div className={styles['floating-icons-container']}>
        {stackData.map((tech, index) => {
          const hasCert = tech.certificates.length > 0;
          return (
            <div
              key={index}
              className={`${styles['floating-icon-wrapper']} glass-panel ${styles[tech.delayClass] || ''} ${hasCert ? styles.clickable : ''}`}
              onClick={() => hasCert && setSelectedTech(tech)}
            >
              <img src={tech.icon} alt={tech.name} className={styles['tech-icon']} />
              <span className={styles['tech-name']}>{tech.name}</span>
              {hasCert && (
                <span className={styles['cert-badge']}>{tech.certificates.length}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Certificates Modal per Technology */}
      {selectedTech && (
        <div className={styles['modal-overlay']} onClick={() => setSelectedTech(null)}>
          <div className={`${styles['modal-content']} glass-panel ${styles['cert-modal']}`} onClick={e => e.stopPropagation()}>
            <button className={styles['modal-close']} onClick={() => setSelectedTech(null)}>
              <X size={24} />
            </button>

            <div className={styles['modal-header']}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={selectedTech.icon} alt={selectedTech.name} style={{ width: '40px', height: '40px' }} />
                <h3 style={{ fontSize: '2rem', margin: 0 }}>{selectedTech.name}</h3>
              </div>

              {selectedTech.subStacks && selectedTech.subStacks.length > 0 && (
                <div className={styles['substacks-container']}>
                  {selectedTech.subStacks.map((sub, idx) => (
                    <div
                      key={idx}
                      className={styles['substack-icon-wrapper']}
                      style={{
                        marginLeft: idx === 0 ? '0' : '-10px',
                        zIndex: selectedTech.subStacks.length - idx,
                        position: 'relative',
                        background: 'rgba(20, 15, 30, 0.9)',
                        borderRadius: '50%',
                        padding: '6px',
                        border: '2px solid rgba(196, 113, 237, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                        transition: 'transform 0.2s ease, z-index 0s'
                      }}
                      title={sub.name}
                    >
                      <img src={sub.icon} alt={sub.name} style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={styles['cert-container']} style={{ width: '100%' }}>
              {selectedTech.certificates.length > 0 ? (
                (() => {
                  const hasFlags = selectedTech.certificates.some(cert => cert.flag);

                  const isCompactGrid = selectedTech.name === 'Databases' || selectedTech.name === 'Front Basic';

                  if (!hasFlags) {
                    return (
                      <div className={styles['cert-gallery']} style={isCompactGrid ? { gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem' } : {}}>
                        {selectedTech.certificates.map(cert => renderCertCard(cert))}
                      </div>
                    );
                  }

                  const groupedCerts = selectedTech.certificates.reduce((acc, cert) => {
                    const group = cert.flag || 'Other';
                    if (!acc[group]) acc[group] = [];
                    acc[group].push(cert);
                    return acc;
                  }, {});

                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '2rem' }}>
                      {Object.entries(groupedCerts).map(([flag, certs]) => (
                        <div key={flag} className={styles['cert-group']} style={{ width: '100%' }}>
                          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid rgba(196, 113, 237, 0.2)', paddingBottom: '0.5rem' }}>
                            {flag}
                          </h4>
                          <div className={styles['cert-gallery']} style={{ marginTop: '0' }}>
                            {certs.map(cert => renderCertCard(cert))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()
              ) : (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', width: '100%', gridColumn: '1 / -1' }}>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
});

export default Stack;
