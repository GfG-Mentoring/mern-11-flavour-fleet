import axiosInstance from './index';

export const getRestaurants = async (latitude: number, longitude: number) => {
  const response = await axiosInstance.get('/restaurants', {
    params: {
      latitude,
      longitude,
    },
  });

  return response.data.data;
};
