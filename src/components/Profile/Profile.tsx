import { useUser } from "../../contexts/UserContext";
import KycStatusCard from "./KycStatusCard";
import styles from "./Profile.module.css";
import badge from "../../styles/statusBadges.module.css";

const Profile = () => {
  const { user } = useUser();

  if (!user) {
    return <div className={styles.empty}>No user data available.</div>;
  }

  return (
    <div className={styles.profilePage}>
      {/* HEADER */}
      <header className={styles.profileHeader}>
        <div>
          <h1>{user.name}</h1>
          <p className={styles.email}>{user.email}</p>
        </div>

        <span
          className={`${badge.badge} ${
            user.subscriptionStatus === "Active" ? badge.success : badge.neutral
          }`}
        >
          {user.subscriptionStatus === "Active" ? "Active Member" : "Inactive"}
        </span>

      </header>

      {/* GRID */}
      <section className={styles.profileGrid}>
        {/* IDENTITY */}
        <div className={styles.card}>
          <h3>Identity</h3>

          <div className={styles.row}>
            <span>Location</span>
            <strong>{user.location || "—"}</strong>
          </div>

          <div className={styles.row}>
            <span>Account Number</span>
            <strong>{user.accountNumber || "—"}</strong>
          </div>
        </div>

        {/* ACCOUNT */}
        <div className={styles.card}>
          <h3>Account</h3>

          <div className={styles.row}>
            <span>Current Level</span>
            <strong>
              Level {user.level} — {user.levelName}
            </strong>
          </div>

          <div className={styles.row}>
            <span>Subscription</span>
            <strong>{user.subscriptionStatus}</strong>
          </div>
        </div>

        {/* SECURITY */}
        <div className={styles.card}>
          <h3>Security</h3>

          <div className={styles.row}>
            <span>KYC Status</span>
            <strong className={styles.warning}>Pending</strong>
          </div>

          <div className={styles.row}>
            <span>Withdrawal PIN</span>
            <strong>••••</strong>
          </div>

          <div className={styles.row}>
            <span>Two-Factor Auth</span>
            <strong>Disabled</strong>
          </div>
        </div>
      </section>

      {/* KYC STATUS (single-column, full-width) */}
      <KycStatusCard />


      {/* ACTIONS */}
      <section className={styles.actions}>
        <button className={styles.primary}>Edit Profile</button>

        {!user.kyc?.completed?.length && (
          <span className={styles.helperText}>
            Complete verification to unlock higher limits
          </span>
        )}
      </section>
    </div>
  );
};

export default Profile;
