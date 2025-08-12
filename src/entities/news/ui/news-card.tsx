import { FC, useState } from "react";
import { EyeOutlined, LikeOutlined } from "@ant-design/icons";

import { NewsCardProps } from "../model/types";
import { NewsModal } from "./news-modal";

import styles from "./news-card.module.scss";

export const NewsCard: FC<NewsCardProps> = ({ news }) => {
  const { title, body, tags, reactions, views } = news;
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <article
        className={styles.card}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
      >
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.body}>{body}</p>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
        <footer className={styles.actions}>
          <button
            className={styles.likeButton}
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <LikeOutlined className={styles.likeIcon} />
            <span>{reactions.likes}</span>
          </button>
          <div
            className={styles.views}
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <EyeOutlined className={styles.viewIcon} />
            <span>{views.toLocaleString()}</span>
          </div>
        </footer>
      </article>
      <NewsModal open={isOpen} onClose={handleClose} news={news} />
    </>
  );
};
