'use client';
import { useState } from 'react';
import styles from './ResumeEditor.module.css';
import { useResumeStore } from '../../store/useResumeStore';

export default function ResumeEditor() {
  const store = useResumeStore();
  const { resumeData } = store;
  const [isExporting, setIsExporting] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState('');

  // 사진 업로드 핸들러 (Base64 변환)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        store.updatePersonalInfo('profileImage', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // PDF 내보내기 로직
  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // PDF 다운로드 전에 contentEditable 속성 비활성화 클론 생성
      const originalPaper = document.getElementById('resume-preview-paper');
      if (!originalPaper) throw new Error("프리뷰 영역을 찾을 수 없습니다.");
      
      const paperClone = originalPaper.cloneNode(true);
      // 에디터 UI 찌꺼기 제거
      paperClone.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
      
      const htmlString = paperClone.outerHTML;

      // 1. 현재 화면의 모든 css 스타일 긁어오기
      const styleNodes = document.querySelectorAll('style, link[rel="stylesheet"]');
      let stylesString = '';
      styleNodes.forEach(node => {
        stylesString += node.outerHTML;
      });

      // 2. 백엔드로 보낼 순수 HTML 완성체 만들기
      const payload = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <base href="${window.location.origin}" />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
            ${stylesString}
            <style>
              body { 
                margin: 0; padding: 0; 
                background: white !important; 
              }
              #resume-preview-paper {
                 width: 100% !important;
                 min-height: auto !important;
                 box-shadow: none !important;
                 padding: 40px !important; 
                 margin: 0 !important;
                 overflow: hidden !important;
                 background-image: none !important; /* PDF 출력시 줄무늬 페이지 가이드라인 숨김 */
              }
              /* 노션 에디터 메뉴 숨김 등 프린트 대응 */
              *[data-placeholder]::before { display: none !important; }
              .bn-side-menu { display: none !important; }
              .bn-block-content { padding-left: 0 !important; }
            </style>
          </head>
          <body>
            ${htmlString}
          </body>
        </html>
      `;

      // 3. API 라우터 호출
      const res = await fetch('/api/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ html: payload })
      });

      if (res.ok) {
        // Blob(바이너리 데이터) 처리하여 자동 다운로드
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Resume_${resumeData.personalInfo.name || 'document'}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        const errorText = await res.text();
        alert(`PDF 변환 서버 응답 오류가 발생했습니다. (상태코드: ${res.status}, 내용: ${errorText})`);
      }
    } catch (e) {
      console.error(e);
      alert('오류가 발생했습니다: ' + e.message + '\n프론트엔드 연결이나 페이로드 크기 문제일 수 있습니다.');
    } finally {
      setIsExporting(false);
    }
  };

  // 웹 퍼블리싱 로직 (DB 저장)
  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData })
      });
      const data = await res.json();
      if (data.success) {
        setPublishedUrl(`${window.location.origin}/p/${data.id}`);
      } else {
        alert('퍼블리싱 중 오류가 발생했습니다: ' + data.error);
      }
    } catch (e) {
      console.error(e);
      alert('오류가 발생했습니다: ' + e.message);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <aside className={styles.editorContainer}>
      <div className={styles.headerBlock}>
        <h2 className={styles.title}>관리 패널</h2>
        <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
          <button onClick={handleExportPDF} disabled={isExporting} className={styles.exportBtn} style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white', padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
            {isExporting ? '변환중..⏳' : 'PDF 📄'}
          </button>
          <button onClick={handlePublish} disabled={isPublishing} className={styles.exportBtn} style={{ flex: 1, backgroundColor: '#10b981', color: 'white', padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
            {isPublishing ? '생성중..⏳' : '웹 URL 🚀'}
          </button>
        </div>
      </div>

      {publishedUrl && (
        <div style={{ backgroundColor: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '6px', marginBottom: '24px', fontSize: '13.5px', wordBreak: 'break-all' }}>
          <strong>🎉 퍼블리싱 성공!</strong><br/>
          아래 링크를 복사하여 회사에 제출하세요:<br/>
          <a href={publishedUrl} target="_blank" rel="noreferrer" style={{ color: '#059669', fontWeight: 'bold', textDecoration: 'underline', marginTop: '4px', display: 'inline-block' }}>
            {publishedUrl}
          </a>
        </div>
      )}

      <div style={{ backgroundColor: '#e0e7ff', color: '#3730a3', padding: '12px', borderRadius: '6px', marginBottom: '24px', fontSize: '13.5px', fontWeight: '500' }}>
        <strong>✨ 알림:</strong> 일반적인 텍스트 수정과 표 그리기는 <b>우측 A4 용지 화면의 글자를 직접 클릭하여</b> 노션처럼 직관적으로 에디팅하세요!
      </div>
      
      {/* 0. 디자인 관리 (NEW) */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>🎨 디자인 테마 설정</h3>
        <div className={styles.inputGroup}>
          <label>템플릿 레이아웃</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => store.updateTheme('layout', 'classic')} 
              style={{ flex: 1, padding: '10px', border: resumeData.theme.layout === 'classic' ? '2px solid #3b82f6' : '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', background: resumeData.theme.layout === 'classic' ? '#eff6ff' : 'white', fontWeight: resumeData.theme.layout === 'classic' ? '600' : '400' }}
            >📜 기본 A4형
            </button>
            <button 
              onClick={() => store.updateTheme('layout', 'portfolio')} 
              style={{ flex: 1, padding: '10px', border: resumeData.theme.layout === 'portfolio' ? '2px solid #3b82f6' : '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', background: resumeData.theme.layout === 'portfolio' ? '#eff6ff' : 'white', fontWeight: resumeData.theme.layout === 'portfolio' ? '600' : '400' }}
            >💼 2단 포트폴리오
            </button>
          </div>
        </div>
        <div className={styles.inputGroup}>
          <label>메인 테마 색상</label>
          <input 
            type="color" 
            value={resumeData.theme?.primaryColor || '#3b82f6'} 
            onChange={(e) => store.updateTheme('primaryColor', e.target.value)} 
            style={{ width: '100%', height: '44px', padding: '0', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }} 
          />
        </div>
      </section>

      {/* 1. 기본 설정 및 사진 */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>기본 추가 설정</h3>
        <div className={styles.inputGroup}>
          <label>증명사진 등록/수정</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>
        <div className={styles.inputGroup}>
          <label>기술 스택 태그 (쉼표로 구분하여 입력)</label>
          <input 
            type="text" 
            name="skills" 
            value={resumeData.personalInfo.skills} 
            onChange={(e) => store.updatePersonalInfo('skills', e.target.value)} 
            placeholder="React, Next.js, TypeScript ..."
          />
        </div>
      </section>

      {/* 2. 링크 (Links) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>외부 링크 버튼</h3>
          <button className={styles.addBtn} onClick={store.addLink}>+ 추가</button>
        </div>
        
        {resumeData.links.map((link, index) => (
          <div key={link.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h4>링크 {index + 1}</h4>
              <button className={styles.deleteBtn} onClick={() => store.removeLink(link.id)}>삭제</button>
            </div>
            <div className={styles.inputGroup}>
              <input type="text" value={link.label} placeholder="라벨명 (예: GitHub)" onChange={(e) => store.updateLink(link.id, 'label', e.target.value)} />
            </div>
            <div className={styles.inputGroup}>
              <input type="text" value={link.url} placeholder="https://..." onChange={(e) => store.updateLink(link.id, 'url', e.target.value)} />
            </div>
          </div>
        ))}
      </section>

      {/* 3. 구역(블록) 관리 */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>이력서 구역 추가 / 삭제</h3>
        <p className={styles.helpText} style={{marginBottom: '12px'}}>우측 화면에 새 항목을 추가하거나 삭제합니다.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          {resumeData.experiences.map((exp, index) => (
            <div key={exp.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '6px', background: 'white' }}>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>경력 구역 #{index + 1}</span>
              <button className={styles.deleteBtn} onClick={() => store.removeExperience(exp.id)}>삭제</button>
            </div>
          ))}
          <button className={styles.addBtn} style={{ padding: '12px', fontSize: '14px' }} onClick={store.addExperience}>+ 새로운 경력 구역 만들기</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '6px', background: 'white' }}>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>학력 구역 #{index + 1}</span>
              <button className={styles.deleteBtn} onClick={() => store.removeEducation(edu.id)}>삭제</button>
            </div>
          ))}
          <button className={styles.addBtn} style={{ padding: '12px', fontSize: '14px' }} onClick={store.addEducation}>+ 새로운 학력 구역 만들기</button>
        </div>
      </section>

    </aside>
  );
}
