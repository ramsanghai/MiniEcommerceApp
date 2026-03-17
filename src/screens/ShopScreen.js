import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput
} from "react-native";

import Icon from "react-native-vector-icons/Ionicons";
import { addFavorite } from "../utils/favoritesStorage";
const products = [
  { id: "1", title: "Spider Plant", category: "Outdoor", price: 250, image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=500"},
  { id: "2", title: "Calathea", category: "Outdoor", price: 300, image: "https://images.unsplash.com/photo-1598887142487-3c854d51c8c4?w=500"},
  { id: "3", title: "Rubber Plant", category: "Outdoor", price: 280, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "4", title: "Song of India", category: "Outdoor", price: 260, image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500"},
  { id: "5", title: "Banana Plant", category: "Outdoor", price: 250, image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1b?w=500"},
  { id: "6", title: "Grey Star Calathea", category: "Outdoor", price: 270, image: "https://images.unsplash.com/photo-1593691509543-c55fb32c8b2c?w=500"},
  { id: "7", title: "ZZ Plant", category: "Indoor", price: 240, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"},
  { id: "8", title: "Palm", category: "Indoor", price: 260, image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1b?w=500"},
  { id: "9", title: "Peace Lily", category: "Indoor", price: 220, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"},
  { id: "10", title: "Aloe Vera", category: "Outdoor", price: 200, image: "https://images.unsplash.com/photo-1593691509543-c55fb32c8b2c?w=500"},
  { id: "11", title: "Snake Plant", category: "Indoor", price: 230, image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=500"},
  { id: "12", title: "Monstera", category: "Indoor", price: 320, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"},
  { id: "13", title: "Areca Palm", category: "Indoor", price: 310, image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500"},
  { id: "14", title: "Pothos", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "15", title: "NEEM", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "16", title: "Chandan", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "17", title: "Hibiscus", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "18", title: "Tulsi", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "19", title: "Kol", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
  { id: "20", title: "Pothos", category: "Indoor", price: 210, image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"},
];

const ShopScreen = ({ navigation }) => {

  const renderItem = ({ item }) => (
    <View style={styles.card}>

      {/* FAVORITE HEART */}
      <TouchableOpacity
        style={styles.heart}
        onPress={() => addFavorite(item)}
      >
        <Icon name="heart-outline" size={22} color="green" />
      </TouchableOpacity>

      {/* PRODUCT CLICK */}
      <TouchableOpacity
        onPress={() => navigation.navigate("ProductDetail", { product: item })}
      >
        <Image source={{ uri: item.image }} style={styles.image} />

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </TouchableOpacity>

    </View>
  );

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.headerContainer}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-outline" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>SHOP</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
          <Icon name="cart-outline" size={24} color="#000" />
        </TouchableOpacity>

      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search"
        style={styles.search}
      />

      {/* CATEGORY */}
      <View style={styles.categoryContainer}>
        <Text style={[styles.categoryBtn, styles.activeCategory]}>All</Text>
        <Text style={styles.categoryBtn}>New</Text>
        <Text style={styles.categoryBtn}>Outdoor</Text>
        <Text style={styles.categoryBtn}>Indoor</Text>
      </View>

      {/* PRODUCTS */}
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
};

export default ShopScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },

  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold"
  },

  search: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 10,
    marginBottom: 15
  },

  categoryContainer: {
    flexDirection: "row",
    marginBottom: 15
  },

  categoryBtn: {
    marginRight: 15,
    fontSize: 16,
    color: "#666"
  },

  activeCategory: {
    backgroundColor: "#1f7a4c",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8
  },

  card: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    margin: 8,
    padding: 10,
    borderRadius: 12
  },

  heart:{
    position:"absolute",
    right:10,
    top:10,
    zIndex:1
  },

  image: {
    height: 140,
    width: "100%",
    borderRadius: 10,
    resizeMode: "cover"
  },

  title: {
    fontSize: 16,
    marginTop: 10
  },

  category: {
    color: "#777"
  },

  price: {
    color: "#1f7a4c",
    fontWeight: "bold",
    marginTop: 5
  }

});