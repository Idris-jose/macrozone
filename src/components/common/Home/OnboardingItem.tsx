import React from "react";
import {
    Image,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import { OnboardingSlide } from "../../../data/onboardingData";

interface Props {
  item: OnboardingSlide;
}

const OnboardingItem: React.FC<Props> = ({ item }) => {
  const { width } = useWindowDimensions();
  const imageSize = width * 0.75;

  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.imageWrapper}>
        <Image
          source={item.image}
          style={{ width: imageSize, height: imageSize }}
          resizeMode="contain"
        />
      </View>

      <View style={styles.textWrapper}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  imageWrapper: {
    flex: 0.6,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrapper: {
    flex: 0.4,
    marginTop: 45,
    alignItems: "center",
  },
  title: {
    fontFamily: "InstrumentSans_700Bold",
    fontSize: 22,
    marginBottom: 10,
    color: "#1a1a2e",
    textAlign: "center",
  },
  description: {
    fontFamily: "InstrumentSans_400Regular",
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 30,
    lineHeight: 22,
  },
});

export default OnboardingItem;
