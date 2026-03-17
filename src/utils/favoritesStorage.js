import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "FAVORITES";

export const getFavorites = async () => {
  const data = await AsyncStorage.getItem(FAVORITES_KEY);
  return data ? JSON.parse(data) : [];
};

export const addFavorite = async (product) => {
  const favorites = await getFavorites();

  const exists = favorites.find(item => item.id === product.id);
  if (exists) return;

  const updated = [...favorites, product];

  await AsyncStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(updated)
  );
};

export const removeFavorite = async (id) => {
  const favorites = await getFavorites();

  const updated = favorites.filter(
    item => item.id !== id
  );

  await AsyncStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(updated)
  );
};