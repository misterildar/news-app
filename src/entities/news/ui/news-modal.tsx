import { FC } from "react";
import { EyeOutlined, LikeOutlined } from "@ant-design/icons";

import { Modal } from "../../../shared/ui/modal";

import { NewsModalProps } from "../model/types";
import styles from "./news-card.module.scss";
import modalStyles from "./news-modal.module.scss";

export const NewsModal: FC<NewsModalProps> = ({ open, onClose, news }) => {
  const { title, body, tags, reactions, views } = news;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      width="75vw"
      rootClassName={modalStyles.newsModalRoot}
    >
      <>
        <p>{body}</p>
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((tag) => (
              <span key={`modal-${tag}`} className={styles.tag}>
                #{tag}
              </span>
            ))}
          </div>
        )}
        <div className={styles.actions}>
          <span>
            <LikeOutlined className={styles.likeIcon} /> {reactions.likes}
          </span>
          <span className={styles.views}>
            <EyeOutlined className={styles.viewIcon} /> {views.toLocaleString()}
          </span>
        </div>
      </>
    </Modal>
  );
};
