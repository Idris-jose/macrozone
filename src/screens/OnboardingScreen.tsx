import React, { useRef, useState } from "react";
import {
    Animated,
    FlatList,
    StyleSheet,
    View,
    ViewToken,
    useWindowDimensions,
} from "react-native";

import OnboardingItem from "../components/common/Home/OnboardingItem";
import Paginator from "../components/common/Home/Paginator";
import PrimaryButton from "../components/common/buttons/PrimaryButton";
import onboardingData from "../data/onboardingData";

interface Props {
  onDone: () => void;
}

const OnboardingScreen: React.FC<Props> = ({ onDone }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const { width } = useWindowDimensions();

  const viewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (
        viewableItems[0]?.index !== undefined &&
        viewableItems[0]?.index !== null
      ) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
  ).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const finishOnboarding = () => {
    onDone();
  };

  const scrollNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToOffset({
        offset: (currentIndex + 1) * width,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  };

  const isLastSlide = currentIndex === onboardingData.length - 1;

  return (
    <View style={styles.container}>
      <View style={{ flex: 3 }}>
        <FlatList
          ref={flatListRef}
          data={onboardingData}
          renderItem={({ item }) => <OnboardingItem item={item} />}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false },
          )}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          scrollEventThrottle={32}
        />
      </View>

      <Paginator data={onboardingData} scrollX={scrollX} />

      <View style={styles.footer}>
        {!isLastSlide ? (
          <>
            <PrimaryButton
              label="Next"
              onPress={scrollNext}
              style={styles.buttonSpacing}
            />
            <PrimaryButton
              variant="outline"
              label="Skip"
              onPress={finishOnboarding}
              style={styles.buttonSpacing}
            />
          </>
        ) : (
          <>
            <PrimaryButton
              label="Register"
              onPress={finishOnboarding}
              style={styles.buttonSpacing}
            />
            <PrimaryButton
              label="Create Account"
              onPress={finishOnboarding}
              variant="outline"
            />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  buttonSpacing: {
    marginBottom: 12,
  },
  skipButton: {
    alignItems: "center",
    paddingVertical: 10,
  },
  skipText: {
    color: "#888",
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
  },
});

export default OnboardingScreen;
