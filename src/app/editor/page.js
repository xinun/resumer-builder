import styles from "./page.module.css";
import ResumeEditor from "../../features/editor/ResumeEditor";
import ResumePreview from "../../features/preview/ResumePreview";

export default function EditorPage() {
  return (
    <div className={styles.pageContainer}>
      <ResumeEditor />
      <ResumePreview />
    </div>
  );
}
