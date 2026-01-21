import type { LevelState } from "../../utils/levels";
import LevelCard from "./LevelCard";
import styles from "./LevelsPage.module.css";

type Props = {
  levels: LevelState[];
  onPreview: (level: LevelState) => void;
};


const LevelsTimeline = ({ levels, onPreview }: Props) => {
  return (
    <div className={styles.levelsTimeline}>
      {levels.map((lvl) => (
        <LevelCard
            key={lvl.level}
            level={lvl}
            onPreview={() => onPreview(lvl)}
        />
    ))}

    </div>
  );
};

export default LevelsTimeline;
