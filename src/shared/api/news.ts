import axios from "axios";

const API_BASE_URL = "https://dummyjson.com";

export const newsApi = {
  getNews: async (limit: number = 10, skip: number = 0) => {
    const response = await axios.get(`${API_BASE_URL}/posts`, {
      params: { limit, skip },
    });
    return response.data;
  },
};
