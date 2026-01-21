import { useEffect } from "react";
import type { LevelDefinition } from "../../data/levels";
import type { LevelState } from "../../utils/levels";
import styles from "./LevelsPage.module.css";

type Props = {
  level: LevelDefinition;
  state: LevelState["state"];
  onClose: () => void;
};

const LevelPreviewModal = ({ level, state, onClose }: Props) => {
  const isNext = state === "next";

  // Safety: never show modal for current or completed
  if (state === "completed" || state === "current") {
    return null;
  }

  // Close on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className={styles.levelsModalBackdrop} onClick={onClose}>
      <div
        className={styles.levelsModal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <h2>
          Level {level.level} — {level.name}
        </h2>

        <p className={styles.levelsModalDescription}>
          {isNext
            ? "You're one step away from unlocking this level."
            : "This level will unlock after you progress through earlier levels."}
        </p>

        {/* PERKS */}
        {level.perks.length > 0 && (
          <div className={styles.levelsModalSection}>
            <h4>Perks</h4>
            <ul className={styles.levelsModalList}>
              {level.perks.map((perk, idx) => (
                <li key={idx}>{perk}</li>
              ))}
            </ul>
          </div>
        )}

        {/* LOAN ACCESS */}
        <div className={styles.levelsModalSection}>
          <h4>Loans</h4>
          {level.loanAccess ? (
            <span className={styles.badgeSuccess}>Loan access enabled</span>
          ) : (
            <span className={styles.badgeMuted}>No loan access at this level</span>
          )}
        </div>

        {/* KYC REQUIREMENTS */}
        {level.kyc.requirements.length > 0 && (
          <div className={styles.levelsModalSection}>
            <h4>Verification Required</h4>
            <p className={styles.levelsModalKycSummary}>
              {level.kyc.summary}
            </p>

            <ul className={styles.levelsModalList}>
              {level.kyc.requirements.map(req => (
                <li key={req.id}>{req.label}</li>
              ))}
            </ul>
          </div>
        )}

        {/* FOOTER HINT */}
        <p className={styles.levelsModalHint}>
          {isNext
            ? "Complete your current level requirements and verification to unlock this tier."
            : "Advance through earlier levels to reach this stage."}
        </p>

        <button
          className={styles.levelsModalClose}
          onClick={onClose}
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default LevelPreviewModal;
