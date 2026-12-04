/**
 * @fileoverview Glass backdrop — the blur target for Android glass.
 *
 * On Android, `expo-blur` only blurs content wrapped in a `BlurTargetView`
 * whose ref is passed to `BlurView.blurTarget`. Without a target it renders
 * a flat translucent tint over whatever happens to be behind — which looks
 * like glass but isn't actually blurring anything.
 *
 * `GlassBackdrop` renders its children inside a `BlurTargetView` and forwards
 * the native ref so a sibling `BlurView` can frost them. This is what makes
 * the card's glass surface actually blur the background gradient + drifting
 * blobs on Android 12+ (API 31+). Older Android and web ignore it and fall
 * back to the translucent frost layer.
 *
 * Usage:
 *   const backdropRef = useRef(null);
 *   <GlassBackdrop ref={backdropRef} style={StyleSheet.absoluteFill}>
 *     <BackgroundFX />
 *   </GlassBackdrop>
 *   <GlassSurface blurTarget={backdropRef} style={styles.blurOverlay} />
 */

import { forwardRef } from "react";
import { BlurTargetView } from "expo-blur";
import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";

export interface GlassBackdropProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** `BlurTargetView` exposed via ref so `BlurView.blurTarget` can hook it up. */
export const GlassBackdrop = forwardRef<any, GlassBackdropProps>((props, ref) => {
  const { children, style } = props;
  return <BlurTargetView ref={ref} style={style}>{children}</BlurTargetView>;
});

GlassBackdrop.displayName = "GlassBackdrop";
