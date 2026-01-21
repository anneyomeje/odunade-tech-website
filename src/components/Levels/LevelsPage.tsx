import { useState } from "react";
import { useUser } from "../../contexts/UserContext";

import LevelsTimeline from "./LevelsTimeline";
import LevelPreviewModal from "./LevelPreviewModal";
import { getLevelStates } from "../../utils/levels";
import type { LevelState } from "../../utils/levels";


import styles from "./LevelsPage.module.css";

const LevelsPage = () => {
  const { user } = useUser();
  const [activeLevel, setActiveLevel] = useState<LevelState | null>(null);

  if (!user) return null;

  const levels = getLevelStates(user);

  return (
    <div className={styles.levelsPage}>
      <header className={styles.levelsHeader}>
        <h1>Your Progress</h1>
        <p className={styles.levelsSubtitle}>
          Advance through levels to unlock higher earnings, faster withdrawals, and loans.
        </p>
      </header>

      <LevelsTimeline
        levels={levels}
        onPreview={(level) => setActiveLevel(level)}
      />

      {activeLevel && (
        <LevelPreviewModal
            level={activeLevel.definition}
            state={activeLevel.state}
            onClose={() => setActiveLevel(null)}
        />
    )}
    </div>
  );
};

export default LevelsPage;
