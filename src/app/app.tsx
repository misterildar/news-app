import { FC } from "react";

import { NewsFeed } from "../widgets/news-feed";
import { ScrollToTop } from "../shared/ui/scroll-to-top";

import "../shared/styles/global.scss";
import styles from "./app.module.scss";

export const App: FC = () => {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <img
            src="/nmh-logo-full.svg"
            alt="News Media Holding"
            className={styles.logo}
          />
        </div>
      </header>
      <main className={styles.main}>
        <NewsFeed />
      </main>
      <ScrollToTop />
    </div>
  );
};
