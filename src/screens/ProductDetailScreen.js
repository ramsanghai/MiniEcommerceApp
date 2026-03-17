import React, {useState} from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from "react-native";
import { addToCart } from "../utils/cartStorage";

const ProductDetailScreen = ({route, navigation}) => {

  const {product} = route.params;
  const [qty,setQty] = useState(0);

  const subtotal = qty * product.price;

  const increase = () => setQty(qty + 1);
  const decrease = () => qty > 0 && setQty(qty - 1);

  const handleCart = () => {
    if(qty === 0) return;
    addToCart(product, qty);
  };

  return (

    <View style={{flex:1}}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {product.title}
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
          <Text style={styles.cartIcon}>🛒</Text>
        </TouchableOpacity>

      </View>


      <ScrollView style={styles.container}>

        {/* Image */}
        <Image source={{uri:product.thumbnail}} style={styles.image}/>

        {/* Tags */}
        <View style={styles.tagRow}>

          <View style={{flexDirection:"row"}}>
            <Text style={styles.tag}>{product.category}</Text>
            <Text style={styles.tag}>{product.brand}</Text>
          </View>

          <Text style={styles.itemsLeft}>
            {product.stock} items left
          </Text>

        </View>


        {/* Title Row */}
        <View style={styles.titleRow}>

          <Text style={styles.title}>
            {product.title}
          </Text>

          <Text style={styles.heart}>♡</Text>

        </View>


        {/* Price */}
        <Text style={styles.price}>
          ${product.price}
        </Text>


        {/* DETAILS */}
        <Text style={styles.sectionTitle}>Details</Text>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Brand</Text>
          <Text>{product.brand}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Category</Text>
          <Text>{product.category}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Rating</Text>
          <Text>{product.rating}</Text>
        </View>


        {/* DESCRIPTION */}
        <Text style={styles.sectionTitle}>Description</Text>

        <Text style={styles.description}>
          {product.description}
        </Text>


        {/* CART SECTION */}
        <View style={styles.cartSection}>

          <View>

            <Text style={styles.picked}>
              You picked {qty} item
            </Text>

            <View style={styles.qtyRow}>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={decrease}
              >
                <Text>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyText}>
                {qty}
              </Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={increase}
              >
                <Text>+</Text>
              </TouchableOpacity>

            </View>

          </View>


          <View>
            <Text style={styles.subLabel}>
              Subtotal
            </Text>

            <Text style={styles.subtotal}>
              ${subtotal}
            </Text>
          </View>

        </View>


        {/* ADD TO CART BUTTON */}
        <TouchableOpacity
          style={[
            styles.cartBtn,
            qty === 0 && styles.cartDisabled
          ]}
          disabled={qty === 0}
          onPress={handleCart}
        >
          <Text style={styles.cartText}>
            ADD TO CART
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </View>

  );
};


const styles = StyleSheet.create({

  header:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    padding:15,
    backgroundColor:"#fff"
  },

  back:{
    fontSize:22
  },

  headerTitle:{
    fontSize:18,
    fontWeight:"600"
  },

  cartIcon:{
    fontSize:22
  },

  container:{
    padding:20
  },

  image:{
    height:250,
    resizeMode:"contain"
  },

  tagRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:15
  },

  tag:{
    backgroundColor:"#0f6b3e",
    color:"#fff",
    paddingHorizontal:12,
    paddingVertical:6,
    borderRadius:6,
    marginRight:10
  },

  itemsLeft:{
    color:"#0f6b3e"
  },

  titleRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginTop:10
  },

  title:{
    fontSize:22,
    fontWeight:"bold"
  },

  heart:{
    fontSize:24
  },

  price:{
    color:"#0f6b3e",
    fontSize:22,
    marginTop:5
  },

  sectionTitle:{
    marginTop:25,
    fontWeight:"bold",
    borderBottomWidth:1,
    borderColor:"#ddd",
    paddingBottom:5
  },

  detailRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:10
  },

  detailLabel:{
    color:"#666"
  },

  description:{
    marginTop:10,
    color:"#555"
  },

  cartSection:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:25
  },

  picked:{
    color:"#777"
  },

  qtyRow:{
    flexDirection:"row",
    alignItems:"center",
    marginTop:10
  },

  qtyBtn:{
    borderWidth:1,
    padding:10,
    width:40,
    alignItems:"center"
  },

  qtyText:{
    marginHorizontal:20,
    fontSize:18
  },

  subLabel:{
    color:"#777"
  },

  subtotal:{
    fontSize:22,
    fontWeight:"bold"
  },

  cartBtn:{
    backgroundColor:"#0f6b3e",
    padding:16,
    borderRadius:10,
    marginTop:20,
    alignItems:"center"
  },

  cartDisabled:{
    backgroundColor:"#cfcfcf"
  },

  cartText:{
    color:"#fff",
    fontWeight:"bold"
  }

});

export default ProductDetailScreen;