import { Ionicons } from "@expo/vector-icons"; // Use @expo/vector-icons for best Expo compatibility
import { useRouter } from "expo-router";
import { Image, Platform, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Header = ({ openDrawer }) => {
  const router = useRouter();

  return (
    <View style={styles.header}>
      {/* LEFT LOGO */}
      <TouchableOpacity onPress={openDrawer} activeOpacity={0.7}>
        <Image
          source={require("../../assets/images/Logo.png")}
          style={styles.headerLogo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* RIGHT SIDE */}
      <View style={styles.headerRight}>
        <TouchableOpacity
          onPress={() => router.push("/Notifications")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={hp('3%')}
            color="#333"
            style={styles.headerIcon}
          />
        </TouchableOpacity>

        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={styles.avatar}
        />

        <TouchableOpacity activeOpacity={0.7}>
          <Ionicons name="ellipsis-vertical" size={hp('3%')} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingVertical: hp('1.2%'),
    paddingHorizontal: wp('5%'),
    borderRadius: wp('8%'),
    marginHorizontal: wp('4%'),
    // Platform-specific spacing to handle status bars correctly
    marginTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : hp('1%'),
    marginBottom: hp('2%'),
    // iOS Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android Shadow
    elevation: 4,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    marginRight: wp('4%'),
  },
  headerLogo: {
    height: hp('5%'),
    width: wp('10%'),
  },
  avatar: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('4.5%'),
    marginRight: wp('4%'),
  },
});

export default Header;