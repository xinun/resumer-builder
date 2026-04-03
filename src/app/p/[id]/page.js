import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import PublishedResumePreview from './PublishedResumePreview';

export const metadata = {
  title: '나의 이력서 포트폴리오',
  description: '동적인 이력서 웹 페이지입니다.',
};

export default async function PublishedResumePage({ params }) {
  const { id } = await params;
  let resumeData = null;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  
  try {
    if (supabaseUrl && supabaseKey) {
      // 1. Supabase 운영 환경에서 조회
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data, error } = await supabase
        .from('resumes')
        .select('raw_data')
        .eq('id', id)
        .single();
        
      if (data) Object.assign(resumeData, data.raw_data);
    } else {
       // 2. 개발 환경 (파일 기반 Mock DB)에서 조회
       const MOCK_DB_PATH = path.join(process.cwd(), '.mock-db.json');
       if (fs.existsSync(MOCK_DB_PATH)) {
          const mockDb = JSON.parse(fs.readFileSync(MOCK_DB_PATH, 'utf-8'));
          resumeData = mockDb[id];
       }
    }
  } catch (err) {
    console.error(err);
  }

  if (!resumeData) {
    return (
      <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' }}>
        <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '24px', color: '#0f172a', marginBottom: '12px' }}>이력서를 찾을 수 없습니다 😢</h2>
          <p style={{ color: '#64748b' }}>유효하지 않은 주소이거나 삭제된 이력서입니다.</p>
        </div>
      </div>
    );
  }

  return <PublishedResumePreview data={resumeData} />;
}
