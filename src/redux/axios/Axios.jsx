import axios from "axios";

export const GET = async (url, params) => {
    const param = params !== undefined ? params : {};
    const response = await axios.get(url, {
      params: {
        ...param,
      },
    });
    return response.data;
  };