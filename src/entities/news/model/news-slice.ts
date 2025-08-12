import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { newsApi } from "../../../shared/api";

import { News, NewsState } from "./types";

const initialState: NewsState = {
  news: [],
  loading: false,
  error: null,
  hasMore: true,
  skip: 0,
};

export const fetchNews = createAsyncThunk(
  "news/fetchNews",
  async ({ limit = 10, skip = 0 }: { limit?: number; skip?: number }) => {
    const response = await newsApi.getNews(limit, skip);
    return response;
  }
);

export const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    resetNews: (state) => {
      state.news = [];
      state.skip = 0;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;

        const existingIds = new Set(state.news.map((item: News) => item.id));
        const newNews = action.payload.posts.filter(
          (item: News) => !existingIds.has(item.id)
        );

        state.news = [...state.news, ...newNews];
        state.skip = action.payload.skip + action.payload.limit;
        state.hasMore = action.payload.posts.length === action.payload.limit;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch news";
      });
  },
});

export const { resetNews } = newsSlice.actions;
