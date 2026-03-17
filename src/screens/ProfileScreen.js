import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert
} from "react-native";

const ProfileScreen = () => {

  const handlePress = (title) => {
    Alert.alert(title, `${title} clicked`);
  };

  const logout = () => {
    Alert.alert("Logout", "You have been logged out");
  };

  const Item = ({ title, onPress }) => (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <Text style={styles.itemText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>

      {/* User Info */}
      <View style={styles.userRow}>
        <Image
          source={{
            uri: "https://randomuser.me/api/portraits/women/44.jpg"
          }}
          style={styles.avatar}
        />

        <View>
          <Text style={styles.name}>Jane Cooper</Text>
          <Text style={styles.email}>jane@gmail.com</Text>
        </View>
      </View>

      {/* General */}
      <Text style={styles.section}>General</Text>
      <View style={styles.divider} />

      <Item title="Edit Profile" onPress={() => handlePress("Edit Profile")} />
      <Item title="Planting Guide" onPress={() => handlePress("Planting Guide")} />
      <Item title="Order History" onPress={() => handlePress("Order History")} />
      <Item title="FAQs" onPress={() => handlePress("FAQs")} />

      {/* Security */}
      <Text style={styles.section}>Security</Text>
      <View style={styles.divider} />

      <Item title="Change Password" onPress={() => handlePress("Change Password")} />
      <Item title="Terms and Policy" onPress={() => handlePress("Terms and Policy")} />
      <Item title="Security Policy" onPress={() => handlePress("Security Policy")} />

      {/* Logout */}
      <TouchableOpacity onPress={logout}>
        <Text style={styles.logout}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#fff"
  },

  userRow:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:30
  },

  avatar:{
    width:60,
    height:60,
    borderRadius:30,
    marginRight:15
  },

  name:{
    fontSize:20,
    fontWeight:"500"
  },

  email:{
    fontSize:16,
    color:"#777"
  },

  section:{
    fontSize:18,
    color:"#888",
    marginTop:10
  },

  divider:{
    height:1,
    backgroundColor:"#ddd",
    marginVertical:10
  },

  item:{
    paddingVertical:15
  },

  itemText:{
    fontSize:18
  },

  logout:{
    color:"red",
    fontSize:18,
    marginTop:20
  }

});
