import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const plantData = [
  {
    id: "1",
    name: "Spider Plant",
    type: "Indoor",
    price: 250,
    image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=500"
  },
  {
    id: "2",
    name: "Song of India",
    type: "Outdoor",
    price: 250,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500"
  },
  {
    id: "3",
    name: "Calathea",
    type: "Indoor",
    price: 250,
    image: "https://images.unsplash.com/photo-1598887142487-3c854d51c8c4?w=500"
  },
  {
    id: "4",
    name: "Rubber Plant",
    type: "Outdoor",
    price: 250,
    image: "https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=500"
  },
  {
    id: "5",
    name: "Palm",
    type: "Indoor",
    price: 260,
    image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1b?w=500"
  },
  {
    id: "6",
    name: "Peace Lily",
    type: "Indoor",
    price: 240,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"
  },
  {
    id: "7",
    name: "Monstera",
    type: "Indoor",
    price: 300,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"
  },
  {
    id: "8",
    name: "Banana Plant",
    type: "Outdoor",
    price: 270,
    image: "https://images.unsplash.com/photo-1600411832986-5a4477b64a1b?w=500"
  }
];

const HomeScreen = ({ navigation }) => {

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const renderPlant = ({ item }) => (
    <View style={styles.card}>

      <TouchableOpacity
        style={styles.heart}
        onPress={() => toggleFavorite(item.id)}
      >
        <Icon
          name={favorites.includes(item.id) ? "heart" : "heart-outline"}
          size={20}
          color="#1f7a4c"
        />
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.type}>{item.type}</Text>
      <Text style={styles.price}>${item.price}</Text>

    </View>
  );

  return (
    <ScrollView style={styles.container}>

      {/* Search + Cart */}

      <View style={styles.searchRow}>

        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search"
            style={styles.searchInput}
          />
          <Icon name="search-outline" size={20} />
        </View>

        <TouchableOpacity style={styles.cartBtn}>
          <Icon name="cart-outline" size={22} />
        </TouchableOpacity>

      </View>

      {/* Banner */}

      <View style={styles.banner}>

        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>
            Planta - shining your
          </Text>
          <Text style={styles.bannerTitle}>
            little space
          </Text>

          <TouchableOpacity>
            <Text style={styles.newArrival}>
              See New Arrivals →
            </Text>
          </TouchableOpacity>
        </View>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
          }}
          style={styles.bannerImg}
        />

      </View>

      {/* Plants Header */}

      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Plants</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View all →</Text>
        </TouchableOpacity>
      </View>

      {/* Plants Grid */}

      <FlatList
        data={plantData}
        renderItem={renderPlant}
        keyExtractor={(item) => item.id}
        numColumns={2}
        scrollEnabled={false}
      />

    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#fff"
  },

  searchRow:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:20
  },

  searchBox:{
    flex:1,
    flexDirection:"row",
    alignItems:"center",
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:12,
    paddingHorizontal:10
  },

  searchInput:{
    flex:1,
    paddingVertical:10
  },

  cartBtn:{
    marginLeft:10,
    backgroundColor:"#f3f3f3",
    padding:10,
    borderRadius:10
  },

  banner:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:20
  },

  bannerTitle:{
    fontSize:20,
    fontWeight:"500"
  },

  newArrival:{
    color:"#1f7a4c",
    marginTop:10
  },

  bannerImg:{
    width:120,
    height:120,
    resizeMode:"contain"
  },

  headerRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginBottom:10
  },

  sectionTitle:{
    fontSize:20,
    fontWeight:"600"
  },

  viewAll:{
    color:"#1f7a4c"
  },

  card:{
    flex:1,
    backgroundColor:"#f5f5f5",
    margin:8,
    padding:10,
    borderRadius:12
  },

  image:{
    height:120,
    borderRadius:10,
    resizeMode:"cover"
  },

  heart:{
    position:"absolute",
    right:10,
    top:10,
    zIndex:1
  },

  name:{
    fontSize:16,
    marginTop:10
  },

  type:{
    color:"#777"
  },

  price:{
    color:"#1f7a4c",
    fontWeight:"bold"
  }

});