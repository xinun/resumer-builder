import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function POST(req) {
  try {
    const { html } = await req.json();

    if (!html) {
      return NextResponse.json({ error: 'HTML payload is required' }, { status: 400 });
    }

    // Puppeteer 브라우저 런칭
    const browser = await puppeteer.launch({
      headless: true, // "new" 대신 표준 true 사용
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    
    // 받아온 HTML을 렌더링 (외부 폰트/이미지 등 무한로딩 방지를 위해 load로 완화)
    await page.setContent(html, { waitUntil: 'load', timeout: 15000 });

    // A4 사이즈 PDF로 변환 (마진 제거)
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px'
      }
    });

    await browser.close();

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="resume.pdf"',
      },
    });
  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
