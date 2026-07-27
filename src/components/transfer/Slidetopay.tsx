import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts } from '../../theme';

const THUMB_SIZE = 56;
const THRESHOLD_RATIO = 0.7; // 70% drag to confirm

interface SlideToPayProps {
  onConfirm: () => void;
  label?: string;
  confirmingLabel?: string;
  disabled?: boolean;
}

export default function SlideToPay({
  onConfirm,
  label = 'Slide to Send',
  confirmingLabel = 'Sending...',
  disabled = false,
}: SlideToPayProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const pan = useRef(new Animated.Value(0)).current;

  // Track max distance thumb can travel
  const maxDistance = Math.max(trackWidth - THUMB_SIZE, 1);

  // Keep latest state in ref for PanResponder callbacks
  const stateRef = useRef({ maxDistance, disabled, confirmed });
  useEffect(() => {
    stateRef.current = { maxDistance, disabled, confirmed };
  }, [maxDistance, disabled, confirmed]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        const { maxDistance: maxDist, disabled: isDisabled, confirmed: isConfirmed } = stateRef.current;
        if (isDisabled || isConfirmed) return;
        const clamped = Math.max(0, Math.min(gestureState.dx, maxDist));
        pan.setValue(clamped);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { maxDistance: maxDist, disabled: isDisabled, confirmed: isConfirmed } = stateRef.current;
        if (isDisabled || isConfirmed) return;

        const currentX = Math.max(0, Math.min(gestureState.dx, maxDist));

        if (currentX >= maxDist * THRESHOLD_RATIO) {
          // Slide completed
          Animated.timing(pan, {
            toValue: maxDist,
            duration: 150,
            useNativeDriver: false,
          }).start(() => {
            setConfirmed(true);
            onConfirm();
          });
        } else {
          // Reset thumb to start
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
            bounciness: 6,
          }).start();
        }
      },
    })
  ).current;

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  const fillWidth = pan.interpolate({
    inputRange: [0, maxDistance],
    outputRange: [THUMB_SIZE, Math.max(trackWidth, THUMB_SIZE)],
    extrapolate: 'clamp',
  });

  const textOpacity = pan.interpolate({
    inputRange: [0, maxDistance * 0.6],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View
      style={[styles.track, disabled && styles.trackDisabled]}
      onLayout={onTrackLayout}
    >
      {/* Filled progress background */}
      <Animated.View style={[styles.fill, { width: fillWidth }]}>
        <LinearGradient
          colors={['#2a52e8', '#4a72ff']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Label */}
      <Animated.Text style={[styles.label, { opacity: textOpacity }]}>
        {confirmed ? confirmingLabel : label}
      </Animated.Text>

      {/* Draggable thumb */}
      {trackWidth > 0 && (
        <Animated.View
          {...panResponder.panHandlers}
          style={[styles.thumb, { transform: [{ translateX: pan }] }]}
        >
          <Text style={styles.thumbArrow}>{confirmed ? '✓' : '›'}</Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#eef1fb',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  trackDisabled: {
    opacity: 0.5,
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: THUMB_SIZE / 2,
    overflow: 'hidden',
  },
  label: {
    alignSelf: 'center',
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart ?? '#2a52e8',
    letterSpacing: 0.3,
  },
  thumb: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 6,
  },
  thumbArrow: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: '#2a52e8',
    marginTop: -2,
  },
});