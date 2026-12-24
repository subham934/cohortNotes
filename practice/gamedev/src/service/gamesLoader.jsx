import { api } from '../config/api';

export const gamesLoader = async () => {
  try {
    const response = await api.get('/games', {
    params: {
      key: import.meta.env.VITE_API_KEY,
    },
  });
  return response;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


export const gameDetailLoader = async ({ params }) => {
  try {
    const response = await api.get(`/games/${params.id}`, {
      params: {
        key: import.meta.env.VITE_API_KEY,
      },
    });
    return response;
  } catch (error) {
    console.error(error);
    throw error;
  }
};