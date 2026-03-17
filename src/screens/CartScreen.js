    import React, { useEffect, useState } from "react";
    import {
      View,
      Text,
      StyleSheet,
      Image,
      TouchableOpacity,
      FlatList
    } from "react-native";

    import { getCart, removeFromCart } from "../utils/cartStorage";

    const CartScreen = ({ navigation }) => {

      const [cart, setCart] = useState([]);

      useEffect(() => {
        loadCart();
      }, []);

      const loadCart = async () => {
        const data = await getCart();
        setCart(data);
      };

      const increaseQty = (id) => {
        const updated = cart.map(item =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        );
        setCart(updated);
      };

      const decreaseQty = (id) => {
        const updated = cart.map(item =>
          item.id === id && item.qty > 1
            ? { ...item, qty: item.qty - 1 }
            : item
        );
        setCart(updated);
      };

      const removeItem = async (id) => {
        await removeFromCart(id);
        loadCart();
      };

      const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );

      const renderItem = ({ item }) => (
        <View style={styles.itemRow}>

          <View style={styles.checkbox} />

          <Image
            source={{ uri: item.thumbnail }}
            style={styles.image}
          />

          <View style={styles.info}>

            <Text style={styles.name}>
              {item.title} | {item.category}
            </Text>

            <Text style={styles.price}>
              ${item.price}
            </Text>

            <View style={styles.qtyRow}>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decreaseQty(item.id)}
              >
                <Text>-</Text>
              </TouchableOpacity>

              <Text style={styles.qty}>
                {item.qty}
              </Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => increaseQty(item.id)}
              >
                <Text>+</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => removeItem(item.id)}
              >
                <Text style={styles.remove}>
                  Remove
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        </View>
      );

      return (

        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>

            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.back}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>CART</Text>

            <View style={{ width: 20 }} />

          </View>

          {/* Cart list */}
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
          />

          {/* Bottom section */}
          <View style={styles.bottom}>

            <View style={styles.subRow}>
              <Text style={styles.subText}>Subtotal</Text>
              <Text style={styles.subPrice}>${subtotal}</Text>
            </View>

            <TouchableOpacity style={styles.checkout}>
              <Text style={styles.checkoutText}>
                Proceed to Checkout →
              </Text>
            </TouchableOpacity>

          </View>

        </View>
      );
    };

    export default CartScreen;


    const styles = StyleSheet.create({

      container:{
        flex:1,
        padding:20,
        backgroundColor:"#fff"
      },

      header:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        marginBottom:20
      },

      back:{
        fontSize:22
      },

      title:{
        fontSize:18,
        fontWeight:"600"
      },

      itemRow:{
        flexDirection:"row",
        alignItems:"center",
        marginBottom:20
      },

      checkbox:{
        width:20,
        height:20,
        borderWidth:1,
        marginRight:10
      },

      image:{
        width:70,
        height:70,
        resizeMode:"contain",
        marginRight:10
      },

      info:{
        flex:1
      },

      name:{
        fontSize:16
      },

      price:{
        color:"#0f6b3e",
        marginTop:3
      },

      qtyRow:{
        flexDirection:"row",
        alignItems:"center",
        marginTop:5
      },

      qtyBtn:{
        borderWidth:1,
        width:30,
        height:30,
        alignItems:"center",
        justifyContent:"center"
      },

      qty:{
        marginHorizontal:10
      },

      remove:{
        marginLeft:15,
        textDecorationLine:"underline"
      },

      bottom:{
        marginTop:20
      },

      subRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginBottom:10
      },

      subText:{
        color:"#777"
      },

      subPrice:{
        fontSize:18,
        fontWeight:"bold"
      },

      checkout:{
        backgroundColor:"#0f6b3e",
        padding:15,
        borderRadius:10,
        alignItems:"center"
      },

      checkoutText:{
        color:"#fff",
        fontWeight:"600"
      }

    });
