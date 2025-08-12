import { FC, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useInView } from "react-intersection-observer";
import { Alert, Empty, Spin } from "antd";

import { fetchNews, NewsCard } from "../../../entities/news";
import { AppDispatch, RootState } from "../../../shared/lib";

import styles from "./news-feed.module.scss";

export const NewsFeed: FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { news, loading, error, hasMore, skip } = useSelector(
    (state: RootState) => state.news
  );

  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: false,
  });

  useEffect(() => {
    if (news.length === 0) {
      dispatch(fetchNews({ limit: 10, skip: 0 }));
    }
  }, [dispatch, news.length]);

  useEffect(() => {
    if (inView && hasMore && !loading) {
      dispatch(fetchNews({ limit: 10, skip }));
    }
  }, [inView, hasMore, loading, dispatch, skip]);

  if (error) {
    return (
      <div className={styles.error}>
        <Alert message="Error" description={error} type="error" showIcon />
      </div>
    );
  }

  if (news.length === 0 && loading) {
    return (
      <div className={styles.loading}>
        <Spin size="large" />
      </div>
    );
  }

  if (news.length === 0 && !loading) {
    return (
      <div className={styles.empty}>
        <Empty description="No news found" />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {news.map((newsItem, index) => (
        <NewsCard key={`${newsItem.id}-${index}`} news={newsItem} />
      ))}

      {hasMore && (
        <div ref={ref} className={styles.loadingSpinner}>
          {loading && <Spin />}
        </div>
      )}

      {!hasMore && news.length > 0 && (
        <div className={styles.noMorePosts}>No more news to load</div>
      )}
    </div>
  );
};
