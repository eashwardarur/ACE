import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, StyleSheet } from 'react-native';

const RotatingText = ({
  texts = [],
  mainClassName = "",
  staggerFrom = "first",
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  staggerDuration = 0.025,
  splitLevelClassName = "",
  transition = { type: "spring", damping: 30, stiffness: 400 },
  rotationInterval = 2000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const currentTextAnim = useRef(new Animated.Value(0)).current;
  const nextTextAnim = useRef(new Animated.Value(1)).current;

  // Convert web-style props to React Native values
  const getAnimatedValue = (prop, anim) => {
    if (prop.y !== undefined) {
      const value = typeof prop.y === 'string' 
        ? parseFloat(prop.y) / 100 
        : prop.y;
      return anim.interpolate({
        inputRange: [0, 1],
        outputRange: [value * 100, 0]
      });
    }
    return 0;
  };

  const initialY = getAnimatedValue(initial, currentTextAnim);
  const exitY = getAnimatedValue(exit, nextTextAnim);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating && texts.length > 1) {
        rotateText();
      }
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating, texts]);

  const rotateText = () => {
    setIsAnimating(true);
    setNextIndex((currentIndex + 1) % texts.length);

    // Exit animation for current text
    Animated.timing(currentTextAnim, {
      toValue: 1,
      duration: 500,
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      useNativeDriver: true
    }).start();

    // Enter animation for next text
    Animated.timing(nextTextAnim, {
      toValue: 0,
      duration: 500,
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      useNativeDriver: true,
      delay: 250
    }).start(() => {
      // Reset animations and update current index
      setCurrentIndex(nextIndex);
      currentTextAnim.setValue(0);
      nextTextAnim.setValue(1);
      setIsAnimating(false);
    });
  };

  // Apply styles based on props
  const containerStyle = {
    ...styles.container,
    overflow: 'hidden',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#06b6d4', // cyan-300 equivalent
  };

  const textContainerStyle = {
    ...styles.textContainer,
    overflow: 'hidden',
    paddingBottom: 4,
  };

  return (
    <View style={containerStyle}>
      <View style={textContainerStyle}>
        {!isAnimating ? (
          <Animated.Text 
            style={[
              styles.text,
              {
                transform: [{ translateY: initialY }]
              }
            ]}
          >
            {texts[currentIndex]}
          </Animated.Text>
        ) : (
          <>
            <Animated.Text 
              style={[
                styles.text,
                {
                  position: 'absolute',
                  transform: [{ 
                    translateY: currentTextAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -120]
                    }) 
                  }]
                }
              ]}
            >
              {texts[currentIndex]}
            </Animated.Text>
            <Animated.Text 
              style={[
                styles.text,
                {
                  transform: [{ 
                    translateY: nextTextAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 100]
                    }) 
                  }]
                }
              ]}
            >
              {texts[nextIndex]}
            </Animated.Text>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    position: 'relative',
    height: 30,
  },
  text: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default RotatingText;