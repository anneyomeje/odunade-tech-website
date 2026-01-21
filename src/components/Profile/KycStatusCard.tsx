import { useUser } from "../../contexts/UserContext";
import { getKycStatusForUser } from "../../utils/kyc";
import styles from "./Profile.module.css";
import badge from "../../styles/statusBadges.module.css";


const KycStatusCard = () => {
  const { user } = useUser();
  if (!user) return null;

  const tiers = getKycStatusForUser(user);

  const currentTier = tiers.find(t => t.level === user.level);
  const nextTier = tiers.find(t => t.level === user.level! + 1);

  return (
    <section className={styles.card}>
      <h3>Verification Status</h3>

      <div className={styles.kycRow}>
        <div className={styles.kycBlock}>
            <span className={styles.label}>Current</span>
            <p>{currentTier?.summary}</p>

            {currentTier?.isSatisfied ? (
            <span className={`${badge.badge} ${badge.success}`}>Verified ✓</span>
            ) : (
            <span className={`${badge.badge} ${badge.warning}`}>Verification incomplete</span>
            )}
        </div>

        {nextTier && nextTier.required.length > 0 && (
            <div className={styles.kycBlock}>
            <span className={styles.label}>Next Level Requires</span>

            <ul className={styles.kycList}>
                {nextTier.pending.map(req => (
                <li key={req.id}>{req.label}</li>
                ))}
            </ul>

            <button className={styles.primaryBtn}>
                Complete Verification
            </button>
            </div>
        )}
      </div>
    </section>
  );
};

export default KycStatusCard;
