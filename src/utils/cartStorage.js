import AsyncStorage from "@react-native-async-storage/async-storage";

const CART_KEY = "CART_ITEMS";

export const getCart = async () => {
  const data = await AsyncStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
};

export const addToCart = async (product, qty) => {
  const cart = await getCart();

  cart.push({
    ...product,
    qty
  });

  await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const removeFromCart = async (id) => {
  const cart = await getCart();

  const updated = cart.filter(item => item.id !== id);

  await AsyncStorage.setItem(CART_KEY, JSON.stringify(updated));
};
