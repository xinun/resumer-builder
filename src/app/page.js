import styles from "./page.module.css";
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.glow} />
      
      <div className={styles.content}>
        <h1 className={styles.title}>
          Build Your <span>Aura</span>
        </h1>
        <p className={styles.subtitle}>
          압도적인 디자인, 완벽한 PDF 최적화.<br />
          당신의 커리어를 빛나게 할 전문가용 이력서를 지금 바로 만들어보세요.
        </p>
        
        <div className={styles.buttonContainer}>
          <Link href="/editor" className={styles.primaryBtn}>
            무료로 이력서 만들기
          </Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.secondaryBtn}>
            Learn More
          </a>
        </div>
      </div>
    </main>
  );
}
