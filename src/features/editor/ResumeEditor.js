'use client';
import styles from './ResumeEditor.module.css';
import { useResumeStore } from '../../store/useResumeStore';

export default function ResumeEditor() {
  const store = useResumeStore();
  const { resumeData } = store;

  // 기본 정보 핸들러
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    store.updatePersonalInfo(name, value);
  };

  // 공통 입력용 컴포넌트 패턴
  return (
    <aside className={styles.editorContainer}>
      <h2 className={styles.title}>내 이력서 작성</h2>
      
      {/* 1. 기본 정보 */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>기본 정보</h3>
        <div className={styles.inputGroup}>
          <label>이름</label>
          <input type="text" name="name" value={resumeData.personalInfo.name} onChange={handlePersonalChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>직무 / 타이틀</label>
          <input type="text" name="title" value={resumeData.personalInfo.title} onChange={handlePersonalChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>이메일</label>
          <input type="email" name="email" value={resumeData.personalInfo.email} onChange={handlePersonalChange} />
        </div>
        <div className={styles.inputGroup}>
          <label>연락처</label>
          <input type="text" name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalChange} />
        </div>
      </section>

      {/* 2. 경력 정보 */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>경력</h3>
          <button className={styles.addBtn} onClick={store.addExperience}>+ 추가</button>
        </div>
        
        {resumeData.experiences.map((exp, index) => (
          <div key={exp.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h4>경력 {index + 1}</h4>
              <button className={styles.deleteBtn} onClick={() => store.removeExperience(exp.id)}>삭제</button>
            </div>
            <div className={styles.inputGroup}>
              <label>회사명</label>
              <input type="text" value={exp.company} onChange={(e) => store.updateExperience(exp.id, 'company', e.target.value)} />
            </div>
            <div className={styles.inputGroup}>
              <label>직책/포지션</label>
              <input type="text" value={exp.position} onChange={(e) => store.updateExperience(exp.id, 'position', e.target.value)} />
            </div>
            <div className={styles.rowGroup}>
              <div className={styles.inputGroup}>
                <label>시작일</label>
                <input type="month" value={exp.startDate} onChange={(e) => store.updateExperience(exp.id, 'startDate', e.target.value)} />
              </div>
              <div className={styles.inputGroup}>
                <label>종료일</label>
                <input type="text" placeholder="YYYY-MM 또는 현재" value={exp.endDate} onChange={(e) => store.updateExperience(exp.id, 'endDate', e.target.value)} />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <label>상세 업무 내용</label>
              <textarea 
                className={styles.textarea}
                value={exp.description} 
                onChange={(e) => store.updateExperience(exp.id, 'description', e.target.value)}
                placeholder="담당했던 업무와 주요 성과를 입력하세요."
              />
            </div>
          </div>
        ))}
      </section>

      {/* 3. 학력 정보 */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>학력</h3>
          <button className={styles.addBtn} onClick={store.addEducation}>+ 추가</button>
        </div>
        
        {resumeData.education.map((edu, index) => (
          <div key={edu.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h4>학력 {index + 1}</h4>
              <button className={styles.deleteBtn} onClick={() => store.removeEducation(edu.id)}>삭제</button>
            </div>
            <div className={styles.inputGroup}>
              <label>학교명</label>
              <input type="text" value={edu.school} onChange={(e) => store.updateEducation(edu.id, 'school', e.target.value)} />
            </div>
            <div className={styles.inputGroup}>
              <label>전공</label>
              <input type="text" value={edu.major} onChange={(e) => store.updateEducation(edu.id, 'major', e.target.value)} />
            </div>
          </div>
        ))}
      </section>

    </aside>
  );
}
