import { FC, useEffect, useState } from "react";
import { UpOutlined } from "@ant-design/icons";

import styles from "./scroll-to-top.module.scss";

export const ScrollToTop: FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      className={`${styles.scrollButton} ${
        isVisible ? styles.visible : styles.hidden
      }`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <UpOutlined className={styles.icon} />
    </button>
  );
};
