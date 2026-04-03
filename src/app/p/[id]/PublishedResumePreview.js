'use client';
import styles from '../../features/preview/ResumePreview.module.css';

export default function PublishedResumePreview({ data }) {
  const { personalInfo, links, experiences, education, theme } = data;
  
  const skillsArray = personalInfo.skills 
    ? personalInfo.skills.split(',').map(s => s.trim()).filter(s => s) 
    : [];
  
  const isPortfolio = theme?.layout === 'portfolio';

  const renderClassicLayout = () => (
    <div className={styles.classicLayout}>
      <header className={styles.headerRow}>
        <div className={styles.headerInfo}>
          <h1 className={styles.name}>{personalInfo.name}</h1>
          <p className={styles.title}>{personalInfo.title}</p>
          <div className={styles.contactInfo}>
            <span>{personalInfo.email}</span>
            <span className={styles.divider}>|</span>
            <span>{personalInfo.phone}</span>
          </div>
          {links.length > 0 && (
            <div className={styles.links}>
              {links.map((link, idx) => (
                <span key={link.id}>
                  <a href={link.url} target="_blank" rel="noreferrer" className={styles.linkAnchor}>{link.label || link.url}</a>
                  {idx < links.length - 1 && <span className={styles.linkDivider}>, </span>}
                </span>
              ))}
            </div>
          )}
        </div>
        {personalInfo.profileImage && (
          <div className={styles.imageWrapper}>
            <img src={personalInfo.profileImage} alt="Profile" className={styles.profileImage}/>
          </div>
        )}
      </header>
      
      {personalInfo.summaryHtml && (
        <section className={styles.summarySection}>
          <div className={styles.summaryText} dangerouslySetInnerHTML={{ __html: personalInfo.summaryHtml }}></div>
        </section>
      )}

      <hr className={styles.line} />
      
      {skillsArray.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsWrapper}>
            {skillsArray.map((skill, index) => (
              <span key={index} className={styles.skillChip}>{skill}</span>
            ))}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        {experiences.map((exp) => (
          <div key={exp.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <h3 className={styles.company}>{exp.company}</h3>
              <span className={styles.date}>{exp.startDate} - {exp.endDate}</span>
            </div>
            <p className={styles.position}>{exp.position}</p>
            {exp.descriptionHtml && <div className={styles.description} dangerouslySetInnerHTML={{ __html: exp.descriptionHtml }}></div>}
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <h3 className={styles.company}>{edu.school}</h3>
              <span className={styles.date}>{edu.startDate} - {edu.endDate}</span>
            </div>
            <p className={styles.position}>{edu.major}</p>
          </div>
        ))}
      </section>
    </div>
  );

  const renderPortfolioLayout = () => (
    <div className={styles.portfolioLayout}>
      <aside className={styles.portfolioSidebar}>
        {personalInfo.profileImage && (
           <div className={styles.pfImageWrapper}>
            <img src={personalInfo.profileImage} alt="Profile" className={styles.pfProfileImage}/>
           </div>
        )}
        <h1 className={styles.pfName}>{personalInfo.name}</h1>
        <p className={styles.pfTitle}>{personalInfo.title}</p>
        <div className={styles.pfSection}>
          <h3 className={styles.pfSectionTitle}>Contact</h3>
          <div className={styles.pfContactInfo}>
            <div>{personalInfo.email}</div>
            <div>{personalInfo.phone}</div>
          </div>
        </div>
        {links.length > 0 && (
          <div className={styles.pfSection}>
            <h3 className={styles.pfSectionTitle}>Links</h3>
            <div className={styles.pfLinks}>
              {links.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className={styles.pfLinkAnchor}>{link.label || link.url}</a>
              ))}
            </div>
          </div>
        )}
        {skillsArray.length > 0 && (
          <div className={styles.pfSection}>
            <h3 className={styles.pfSectionTitle}>Skills</h3>
            <div className={styles.pfSkillsWrapper}>
              {skillsArray.map((skill, index) => (
                <span key={index} className={styles.pfSkillChip}>{skill}</span>
              ))}
            </div>
          </div>
        )}
      </aside>
      <main className={styles.portfolioMain}>
        {personalInfo.summaryHtml && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About Me</h2>
            <div className={styles.summaryText} dangerouslySetInnerHTML={{ __html: personalInfo.summaryHtml }}></div>
          </section>
        )}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.pfItem}>
              <div className={styles.pfItemLeft}>
                 <span className={styles.pfDate}>{exp.startDate}<br/>|<br/>{exp.endDate}</span>
              </div>
              <div className={styles.pfItemRight}>
                <h3 className={styles.company}>{exp.company}</h3>
                <p className={styles.position}>{exp.position}</p>
                {exp.descriptionHtml && <div className={styles.description} dangerouslySetInnerHTML={{ __html: exp.descriptionHtml }}></div>}
              </div>
            </div>
          ))}
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className={styles.pfItem}>
              <div className={styles.pfItemLeft}>
                 <span className={styles.pfDate}>{edu.startDate}<br/>|<br/>{edu.endDate}</span>
              </div>
              <div className={styles.pfItemRight}>
                <h3 className={styles.company}>{edu.school}</h3>
                <p className={styles.position}>{edu.major}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );

  return (
    <div style={{ display: 'flex', justifyContent: 'center', backgroundColor: '#cbd5e1', minHeight: '100vh', padding: '40px' }}>
      <div 
        id="resume-preview-paper" 
        className={styles.a4Paper} 
        style={{ 
          '--primary-color': theme?.primaryColor || '#3b82f6',
          padding: isPortfolio ? 0 : '50px'
        }}
      >
        {isPortfolio ? renderPortfolioLayout() : renderClassicLayout()}
      </div>
    </div>
  );
}
