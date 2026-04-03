'use client';
import styles from './ResumePreview.module.css';
import { useResumeStore } from '../../store/useResumeStore';

export default function ResumePreview() {
  const { resumeData } = useResumeStore();
  const { personalInfo, experiences, education } = resumeData;

  return (
    <main className={styles.previewContainer}>
      <div className={styles.a4Paper}>
        {/* 헤더: 개인정보 */}
        <header className={styles.header}>
          <h1 className={styles.name}>{personalInfo.name || '이름 없음'}</h1>
          <p className={styles.title}>{personalInfo.title}</p>
          <div className={styles.contactInfo}>
            <span>{personalInfo.email}</span>
            {personalInfo.email && personalInfo.phone && <span className={styles.divider}>|</span>}
            <span>{personalInfo.phone}</span>
          </div>
        </header>

        <hr className={styles.line} />

        {/* 본문: 경력 */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.item}>
              <div className={styles.itemHeader}>
                <h3 className={styles.company}>{exp.company}</h3>
                <span className={styles.date}>{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className={styles.position}>{exp.position}</p>
              <p className={styles.description}>{exp.description}</p>
            </div>
          ))}
        </section>

        {/* 본문: 학력 */}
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
    </main>
  );
}
