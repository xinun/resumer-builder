import { create } from 'zustand';

// 초기 이력서 데이터 구조 (스키마)
const initialResumeData = {
  personalInfo: {
    name: '김개발',
    email: 'dev@example.com',
    phone: '010-1234-5678',
    title: '프론트엔드 개발자',
    profileImage: '', // base64 형태의 사진 정보가 들어갑니다.
    summaryHtml: '<p>웹 표준을 준수하며 사용자 경험 향상에 집착하는 개발자입니다. 복잡한 문제를 직관적으로 풀어내는 과정에서 즐거움을 느낍니다.</p>',
    summaryBlocks: undefined,
    skills: 'React, Next.js, TypeScript, Zustand, CSS Modules',
  },
  theme: {
    layout: 'classic',
    primaryColor: '#3b82f6',
  },
  links: [
    { id: '1', label: 'GitHub', url: 'https://github.com/' },
    { id: '2', label: 'Blog', url: 'https://velog.io/' },
  ],
  experiences: [
    {
      id: '1',
      company: '테크 컴퍼니',
      position: '주니어 프론트엔드 개발자',
      startDate: '2023-01',
      endDate: '현재',
      descriptionHtml: '<p>사내 백오피스 프론트엔드 개발 및 유지보수, 기존 레거시 코드 리팩토링 참여</p>',
      descriptionBlocks: undefined,
    }
  ],
  education: [
    {
      id: '1',
      school: '한국대학교',
      major: '컴퓨터공학과',
      startDate: '2016-03',
      endDate: '2022-02',
    }
  ],
};

export const useResumeStore = create((set) => ({
  resumeData: initialResumeData,
  
  // 1. 테마 업데이트 액션
  updateTheme: (field, value) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        theme: { ...state.resumeData.theme, [field]: value }
      }
    })),

  // 2. 개인정보 업데이트 액션 (사진, 설명, 스킬 포함)
  updatePersonalInfo: (field, value) => 
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        personalInfo: { ...state.resumeData.personalInfo, [field]: value }
      }
    })),

  // 2. 외부 링크 (Links) 액션
  addLink: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        links: [
          ...state.resumeData.links,
          { id: Date.now().toString(), label: '', url: '' }
        ]
      }
    })),
  updateLink: (id, field, value) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        links: state.resumeData.links.map((link) =>
          link.id === id ? { ...link, [field]: value } : link
        )
      }
    })),
  removeLink: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        links: state.resumeData.links.filter((link) => link.id !== id)
      }
    })),

  // 3. 경력 (Experience) 액션
  addExperience: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experiences: [
          ...state.resumeData.experiences,
          { id: Date.now().toString(), company: '', position: '', startDate: '', endDate: '', descriptionHtml: '', descriptionBlocks: undefined }
        ]
      }
    })),
  updateExperience: (id, field, value) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experiences: state.resumeData.experiences.map((exp) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        )
      }
    })),
  removeExperience: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experiences: state.resumeData.experiences.filter((exp) => exp.id !== id)
      }
    })),

  // 4. 학력 (Education) 액션
  addEducation: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: [
          ...state.resumeData.education,
          { id: Date.now().toString(), school: '', major: '', startDate: '', endDate: '' }
        ]
      }
    })),
  updateEducation: (id, field, value) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.map((edu) =>
          edu.id === id ? { ...edu, [field]: value } : edu
        )
      }
    })),
  removeEducation: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id)
      }
    })),
}));
