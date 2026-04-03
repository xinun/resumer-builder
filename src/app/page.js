import styles from "./page.module.css";
import ResumeEditor from "../features/editor/ResumeEditor";
import ResumePreview from "../features/preview/ResumePreview";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <ResumeEditor />
      <ResumePreview />
    </div>
  );
}
