'use client';
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";

export default function RichTextEditor({ initialBlocks, onChange }) {
  // BlockNote 에디터 초기화
  const editor = useCreateBlockNote({
    initialContent: initialBlocks && initialBlocks.length > 0 ? initialBlocks : undefined,
  });

  const handleChange = async () => {
    // 1. 순수 블록 JSON (상태 저장용)
    const blocks = editor.document;
    // 2. 프리뷰용 순수 HTML 변환 (A4 템플릿에 출력할 용도)
    const html = await editor.blocksToHTMLLossy(blocks);
    
    onChange(blocks, html);
  };

  return (
    <div style={{ minHeight: '80px', margin: '-10px' }}>
      <BlockNoteView 
        editor={editor} 
        onChange={handleChange} 
        theme="light" 
      />
    </div>
  );
}
