import { useState } from "react";
import styles from "./Wallet.module.css";

type Props = {
    amount: number;
    onConfirm: (pin: string) => void;
    onClose: () => void;
};

const WithdrawModal = ({ amount, onConfirm, onClose }: Props) => {
    const [pin, setPin] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleConfirm = () => {
        if (pin.length < 4) {
            setError("Enter your 4-digit PIN");
        } else if (pin.length > 4) {
            setError("Pin should be 4 digits")
        }

        return;

        setError(null); 
        onConfirm(pin);
    };

    return(
        <div className={styles.modalBackdrop} onClick={onClose}>
            <div className={styles.modal}
            onClick={(e) => e.stopPropagation()}
            >
                <h3>Confirm Withdrawal</h3>

                <p className={styles.modalAmount}>
                    Withdraw ₦{amount.toLocaleString()}
                </p>

                <input 
                type="password"
                placeholder="Enter PIN"
                value={pin}
                onChange={e => setPin(e.target.value)}
                />

                { error && <p className={styles.error}>{error}</p>}

                <div className={styles.modalActions}>
                    <button className={styles.secondaryBtn} onClick={onClose}>
                        Cancel
                    </button>

                    <button className={styles.primaryBtn} onClick={handleConfirm}>
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    )
};

export default WithdrawModal;