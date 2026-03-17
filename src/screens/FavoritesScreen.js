import React, {useState, useCallback} from "react";
import {
View,
Text,
FlatList,
Image,
StyleSheet
} from "react-native";
import {useFocusEffect} from "@react-navigation/native";
import {getFavorites} from "../utils/favoritesStorage";

const FavoritesScreen = () => {

const [favorites,setFavorites] = useState([]);

const loadFavorites = async () => {
  const data = await getFavorites();
  setFavorites(data);
};

useFocusEffect(
  useCallback(()=>{
    loadFavorites();
  },[])
);

const renderItem = ({item}) => (

<View style={styles.card}>

<Image
source={{uri:item.image}}
style={styles.image}
/>

<Text style={styles.title}>
{item.title}
</Text>

<Text style={styles.category}>
{item.category}
</Text>

<Text style={styles.price}>
${item.price}
</Text>

</View>

);

return(

<View style={styles.container}>

<FlatList
data={favorites}
renderItem={renderItem}
keyExtractor={(item)=>item.id.toString()}
numColumns={2}
showsVerticalScrollIndicator={false}
/>

</View>

);
};

export default FavoritesScreen;

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:"#fff"
},

card:{
flex:1,
backgroundColor:"#f5f5f5",
margin:8,
padding:10,
borderRadius:12
},

image:{
height:140,
width:"100%",
borderRadius:10,
resizeMode:"cover"
},

title:{
fontSize:16,
marginTop:8
},

category:{
color:"#777"
},

price:{
color:"#1f7a4c",
fontWeight:"bold",
marginTop:5
}

});