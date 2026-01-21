import type { LevelState } from "../../utils/levels";
import styles from "./LevelsPage.module.css";
import badge from "../../styles/statusBadges.module.css";

type Props = {
    level: LevelState;
    onPreview: () => void;
};

const stateClassMap: Record<
  "completed" | "current" | "next" | "locked",
  string
> = {
  completed: styles.levelCompleted,
  current: styles.levelCurrent,
  next: styles.levelNext,
  locked: styles.levelLocked,
};


const LevelCard = ({ level, onPreview }: Props) => {
  const { state, definition } = level;
  const isPreviewable = state === "locked" || state === "next";
  const showKycHint = state === "next" || state === "locked";



  return (
    <div
       className={`${styles.levelCard} ${stateClassMap[state]}`}
      onClick={isPreviewable ? onPreview : undefined}
    >
      <span className={styles.levelDot} />

      <div className={styles.levelCardHeader}>
        <h3>
          Level {definition.level} — {definition.name}
        </h3>

        {/* STATUS BADGES */}
        {state === "completed" && (
          <span className={`${badge.badge} ${badge.success}`}>
            ✓ Completed
          </span>
        )}

        {state === "current" && (
          <span className={`${badge.badge} ${badge.info}`}>
            Current
          </span>
        )}

        {state === "next" && (
          <span className={`${badge.badge} ${badge.warning}`}>
            Next
          </span>
        )}

        {state === "locked" && (
          <span className={`${badge.badge} ${badge.neutral}`}>
            Locked
          </span>
        )}

    </div>

    <p className={styles.levelDescription}>
      Unlock higher earning limits, better withdrawal terms, and premium access.
    </p>

    {showKycHint && level.definition.kyc.requirements.length > 0 && (
      <span className={styles.kycHint}>
        Requires identity verification
      </span>
    )}

    </div>
  );
};

export default LevelCard;
