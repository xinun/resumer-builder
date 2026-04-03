'use client';
import styles from './ResumePreview.module.css';
import { useResumeStore } from '../../store/useResumeStore';
import dynamic from 'next/dynamic';

const RichTextEditor = dynamic(() => import('../../components/RichTextEditor'), { 
  ssr: false, 
  loading: () => <div>에디터 로딩중...</div> 
});

export default function ResumePreview() {
  const store = useResumeStore();
  const { personalInfo, links, experiences, education, theme } = store.resumeData;

  const handleBlur = (field, e) => {
    store.updatePersonalInfo(field, e.currentTarget.textContent);
  };

  const handleExpBlur = (id, field, e) => {
    store.updateExperience(id, field, e.currentTarget.textContent);
  };

  const handleEduBlur = (id, field, e) => {
    store.updateEducation(id, field, e.currentTarget.textContent);
  };

  const skillsArray = personalInfo.skills 
    ? personalInfo.skills.split(',').map(s => s.trim()).filter(s => s) 
    : [];

  const isPortfolio = theme?.layout === 'portfolio';

  const renderClassicLayout = () => (
    <div className={styles.classicLayout}>
      {/* 헤더: 개인정보 & 사진 */}
      <header className={styles.headerRow}>
        <div className={styles.headerInfo}>
          <h1 className={`${styles.name} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('name', e)} placeholder="이름 입력">{personalInfo.name}</h1>
          <p className={`${styles.title} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('title', e)} placeholder="직무 타이틀">{personalInfo.title}</p>
          <div className={styles.contactInfo}>
            <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('email', e)} placeholder="이메일">{personalInfo.email}</span>
            <span className={styles.divider}>|</span>
            <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('phone', e)} placeholder="전화번호">{personalInfo.phone}</span>
          </div>
          {/* 개인 링크 영역 */}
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
        {/* 프로필 사진 영역 */}
        {personalInfo.profileImage && (
          <div className={styles.imageWrapper}>
            <img src={personalInfo.profileImage} alt="Profile" className={styles.profileImage}/>
          </div>
        )}
      </header>

      {/* 자기소개 (BlockNote Inline) */}
      <section className={styles.summarySection}>
        <div className={styles.summaryText}>
          <RichTextEditor
            initialBlocks={personalInfo.summaryBlocks}
            onChange={(blocks, html) => {
              store.updatePersonalInfo('summaryBlocks', blocks);
              store.updatePersonalInfo('summaryHtml', html);
            }}
          />
        </div>
      </section>
      <hr className={styles.line} />
      {/* 스킬 */}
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
      {/* 본문: 경력 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        {experiences.map((exp) => (
          <div key={exp.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <h3 className={`${styles.company} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'company', e)} placeholder="회사명">{exp.company}</h3>
              <span className={styles.date}>
                <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'startDate', e)} placeholder="시작일">{exp.startDate}</span>
                {" - "}
                <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'endDate', e)} placeholder="종료일">{exp.endDate}</span>
              </span>
            </div>
            <p className={`${styles.position} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'position', e)} placeholder="직무/부서">{exp.position}</p>
            <div className={styles.description}>
              <RichTextEditor
                initialBlocks={exp.descriptionBlocks}
                onChange={(blocks, html) => {
                  store.updateExperience(exp.id, 'descriptionBlocks', blocks);
                  store.updateExperience(exp.id, 'descriptionHtml', html);
                }}
              />
            </div>
          </div>
        ))}
      </section>
      {/* 본문: 학력 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <h3 className={`${styles.company} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'school', e)} placeholder="학교명">{edu.school}</h3>
              <span className={styles.date}>
                <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'startDate', e)} placeholder="입학년도">{edu.startDate}</span>
                {" - "}
                <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'endDate', e)} placeholder="졸업년도">{edu.endDate}</span>
              </span>
            </div>
            <p className={`${styles.position} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'major', e)} placeholder="전공">{edu.major}</p>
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
        <h1 className={`${styles.pfName} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('name', e)} placeholder="이름 입력">{personalInfo.name}</h1>
        <p className={`${styles.pfTitle} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('title', e)} placeholder="직무 타이틀">{personalInfo.title}</p>
        
        <div className={styles.pfSection}>
          <h3 className={styles.pfSectionTitle}>Contact</h3>
          <div className={styles.pfContactInfo}>
            <div className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('email', e)} placeholder="이메일">{personalInfo.email}</div>
            <div className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleBlur('phone', e)} placeholder="전화번호">{personalInfo.phone}</div>
          </div>
        </div>

        {links.length > 0 && (
          <div className={styles.pfSection}>
            <h3 className={styles.pfSectionTitle}>Links</h3>
            <div className={styles.pfLinks}>
              {links.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className={styles.pfLinkAnchor}>
                  {link.label || link.url}
                </a>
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
        {/* 자기소개 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.summaryText}>
            <RichTextEditor
              initialBlocks={personalInfo.summaryBlocks}
              onChange={(blocks, html) => {
                store.updatePersonalInfo('summaryBlocks', blocks);
                store.updatePersonalInfo('summaryHtml', html);
              }}
            />
          </div>
        </section>

        {/* 경력 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.pfItem}>
              <div className={styles.pfItemLeft}>
                <span className={styles.pfDate}>
                  <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'startDate', e)} placeholder="시작">{exp.startDate}</span>
                  <br/>|<br/>
                  <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'endDate', e)} placeholder="종료">{exp.endDate}</span>
                </span>
              </div>
              <div className={styles.pfItemRight}>
                <h3 className={`${styles.company} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'company', e)} placeholder="회사명">{exp.company}</h3>
                <p className={`${styles.position} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleExpBlur(exp.id, 'position', e)} placeholder="직무/부서">{exp.position}</p>
                <div className={styles.description}>
                  <RichTextEditor
                    initialBlocks={exp.descriptionBlocks}
                    onChange={(blocks, html) => {
                      store.updateExperience(exp.id, 'descriptionBlocks', blocks);
                      store.updateExperience(exp.id, 'descriptionHtml', html);
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 학력 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className={styles.pfItem}>
              <div className={styles.pfItemLeft}>
                <span className={styles.pfDate}>
                  <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'startDate', e)} placeholder="입학">{edu.startDate}</span>
                  <br/>|<br/>
                  <span className={styles.editable} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'endDate', e)} placeholder="졸업">{edu.endDate}</span>
                </span>
              </div>
              <div className={styles.pfItemRight}>
                <h3 className={`${styles.company} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'school', e)} placeholder="학교명">{edu.school}</h3>
                <p className={`${styles.position} ${styles.editable}`} contentEditable suppressContentEditableWarning onBlur={(e) => handleEduBlur(edu.id, 'major', e)} placeholder="전공">{edu.major}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );

  return (
    <main className={styles.previewContainer}>
      <div 
        id="resume-preview-paper" 
        className={styles.a4Paper} 
        style={{ 
          '--primary-color': theme?.primaryColor || '#3b82f6',
          padding: isPortfolio ? 0 : '50px' // 포트폴리오는 그리드가 패딩 대체
        }}
      >
        {isPortfolio ? renderPortfolioLayout() : renderClassicLayout()}
      </div>
    </main>
  );
}
