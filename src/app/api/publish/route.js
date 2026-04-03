import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// 로컬 테스트용 모의 DB 파일 (키가 없을 때 작동)
const MOCK_DB_PATH = path.join(process.cwd(), '.mock-db.json');

export async function POST(req) {
  try {
    const { resumeData } = await req.json();
    const id = uuidv4().slice(0, 8); // 예: 'c4b2f1x9'

    if (supabaseUrl && supabaseKey) {
      // 1. Supabase 운영 환경
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error } = await supabase
        .from('resumes')
        .insert([{ id, raw_data: resumeData }]);

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }
      return NextResponse.json({ success: true, id, message: 'DB 저장 완료!' });
    } else {
      // 2. 개발 환경 (Supabase 키 누락시 파일로 자동 임시저장)
      let mockDb = {};
      if (fs.existsSync(MOCK_DB_PATH)) {
        mockDb = JSON.parse(fs.readFileSync(MOCK_DB_PATH, 'utf-8'));
      }
      mockDb[id] = resumeData;
      fs.writeFileSync(MOCK_DB_PATH, JSON.stringify(mockDb, null, 2));

      return NextResponse.json({ success: true, id, message: '로컬 DB 임시 저장 완료!' });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
