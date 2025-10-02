import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WeatherAnimationProps {
  weatherIcon: string;
}

const WeatherAnimation: React.FC<WeatherAnimationProps> = ({ weatherIcon }) => {
  const sunAnim = useRef(new Animated.Value(0)).current;
  const rainAnim = useRef(new Animated.Value(0)).current;
  const snowAnim = useRef(new Animated.Value(0)).current;
  const cloudAnim = useRef(new Animated.Value(0)).current;
  
  // Referencias para las animaciones
  const animationRefs = useRef<Animated.CompositeAnimation[]>([]);

  useEffect(() => {
    startAnimation();
    
    // Cleanup function
    return () => {
      // Detener todas las animaciones
      animationRefs.current.forEach(animation => {
        if (animation) {
          animation.stop();
        }
      });
      animationRefs.current = [];
    };
  }, [weatherIcon]);

  const startAnimation = () => {
    // Reset animations
    sunAnim.setValue(0);
    rainAnim.setValue(0);
    snowAnim.setValue(0);
    cloudAnim.setValue(0);

    // Limpiar animaciones anteriores
    animationRefs.current.forEach(anim => anim?.stop());
    animationRefs.current = [];

    // Animación según el clima
    if (weatherIcon.includes('01')) {
      // Sol - animación de pulsación más suave
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(sunAnim, {
            toValue: 1,
            duration: 3000, // Más lento
            useNativeDriver: true,
          }),
          Animated.timing(sunAnim, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      animationRefs.current.push(animation);
    } else if (weatherIcon.includes('09') || weatherIcon.includes('10')) {
      // Lluvia - animación más suave
      const animation = Animated.loop(
        Animated.timing(rainAnim, {
          toValue: 1,
          duration: 2000, // Más lento
          useNativeDriver: true,
        })
      );
      animation.start();
      animationRefs.current.push(animation);
    } else if (weatherIcon.includes('13')) {
      // Nieve - animación más suave
      const animation = Animated.loop(
        Animated.timing(snowAnim, {
          toValue: 1,
          duration: 4000, // Más lento
          useNativeDriver: true,
        })
      );
      animation.start();
      animationRefs.current.push(animation);
    } else if (weatherIcon.includes('02') || weatherIcon.includes('03') || weatherIcon.includes('04')) {
      // Nubes - movimiento más suave
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(cloudAnim, {
            toValue: 1,
            duration: 6000, // Más lento
            useNativeDriver: true,
          }),
          Animated.timing(cloudAnim, {
            toValue: 0,
            duration: 6000,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      animationRefs.current.push(animation);
    }
  };

  const sunScale = sunAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05], // Menos escala
  });

  const rainTranslate = rainAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-30, 30], // Menos movimiento
  });

  const snowTranslate = snowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 20], // Menos movimiento
  });

  const cloudTranslate = cloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-15, 15], // Menos movimiento
  });

  const renderAnimation = () => {
    if (weatherIcon.includes('01')) {
      return (
        <Animated.View style={[styles.animation, { transform: [{ scale: sunScale }] }]}>
          <Ionicons name="sunny" size={60} color="rgba(255,255,255,0.2)" />
        </Animated.View>
      );
    } else if (weatherIcon.includes('09') || weatherIcon.includes('10')) {
      return (
        <View style={styles.rainContainer}>
          {[1, 2, 3].map((i) => ( // Menos elementos
            <Animated.View
              key={i}
              style={[
                styles.rainDrop,
                {
                  left: i * 20,
                  transform: [{ translateY: rainTranslate }],
                  opacity: rainAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.2, 0.6], // Menos opacidad
                  }),
                },
              ]}
            />
          ))}
        </View>
      );
    } else if (weatherIcon.includes('13')) {
      return (
        <View style={styles.snowContainer}>
          {[1, 2, 3, 4].map((i) => ( // Menos elementos
            <Animated.View
              key={i}
              style={[
                styles.snowFlake,
                {
                  left: i * 15,
                  transform: [{ translateY: snowTranslate }],
                },
              ]}
            >
              <Ionicons name="snow" size={12} color="rgba(255,255,255,0.5)" />
            </Animated.View>
          ))}
        </View>
      );
    } else if (weatherIcon.includes('02') || weatherIcon.includes('03') || weatherIcon.includes('04')) {
      return (
        <Animated.View style={[styles.animation, { transform: [{ translateX: cloudTranslate }] }]}>
          <Ionicons name="cloud" size={70} color="rgba(255,255,255,0.3)" />
        </Animated.View>
      );
    }

    return null;
  };

  return <View style={styles.container}>{renderAnimation()}</View>;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0, // Asegurar que esté detrás
  },
  animation: {
    position: 'absolute',
  },
  rainContainer: {
    position: 'absolute',
    top: 50,
    flexDirection: 'row',
  },
  rainDrop: {
    width: 2,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderRadius: 10,
    marginHorizontal: 4,
  },
  snowContainer: {
    position: 'absolute',
    top: 30,
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 80,
  },
  snowFlake: {
    margin: 4,
  },
});

export default WeatherAnimation;