import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

import theme from "@/theme/lightTheme";

import {
  Container,
  Message,
} from "./Toast.styles";

interface ToastProps {
  visible: boolean;
  message: string;
  duration?: number;
  onHide: () => void;
}

export const Toast = ({
  visible,
  message,
  duration = 2500,
  onHide,
}: ToastProps) => {
  useEffect(() => {
    if (!visible) {
      return;
    }

    const timeoutId = setTimeout(onHide, duration);

    return () => clearTimeout(timeoutId);
  }, [duration, onHide, visible]);

  if (!visible) {
    return null;
  }

  return (
    <Container pointerEvents="none">
      <Ionicons
        name="checkmark-circle-outline"
        size={20}
        color={theme.colors.white}
      />
      <Message>{message}</Message>
    </Container>
  );
};
