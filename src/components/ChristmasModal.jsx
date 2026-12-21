
import { useEffect } from "react";
import styles from "../style/ChristmasModal.module.css";

const snowflakes = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 10}s`,
  duration: `${5 + Math.random() * 10}s`,
  size: `${8 + Math.random() * 12}px`,
}));

export default function ChristmasModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    // Close only when the actual backdrop is clicked
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={handleBackdropClick}
    >
      {/* Snowfall */}
      <div className={styles.snowContainer}>
        {snowflakes.map((snow) => (
          <span
            key={snow.id}
            className={styles.snowflake}
            style={{
              left: snow.left,
              animationDelay: snow.delay,
              animationDuration: snow.duration,
              fontSize: snow.size,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Modal */}
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Christmas bonus announcement"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          aria-label="Close modal"
        >
          &times;
        </button>

        <img
          src="/images/Tour%20Cares%20Christmas%20Bonus%20Celebration.png"
          alt="Tour Cares Christmas Bonus Celebration"
          className={styles.poster}
        />
      </div>
    </div>
  );
}
