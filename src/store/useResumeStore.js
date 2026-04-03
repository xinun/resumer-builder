import { create } from 'zustand';

// 초기 이력서 데이터 구조 (스키마)
const initialResumeData = {
  personalInfo: {
    name: '김개발',
    email: 'dev@example.com',
    phone: '010-1234-5678',
    title: '프론트엔드 개발자',
  },
  experiences: [
    {
      id: '1',
      company: '테크 컴퍼니',
      position: '주니어 개발자',
      startDate: '2023-01',
      endDate: '현재',
      description: '사내 백오피스 프론트엔드 개발 및 유지보수',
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
  
  // 1. 개인정보 업데이트 액션
  updatePersonalInfo: (field, value) => 
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        personalInfo: { ...state.resumeData.personalInfo, [field]: value }
      }
    })),
    
  // 2. 경력 (Experience) 액션
  addExperience: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experiences: [
          ...state.resumeData.experiences,
          { id: Date.now().toString(), company: '', position: '', startDate: '', endDate: '', description: '' }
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

  // 3. 학력 (Education) 액션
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
