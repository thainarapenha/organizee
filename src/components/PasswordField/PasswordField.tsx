import { useState } from "react"
import { Pressable } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import theme from "@/theme/lightTheme"

import {
  PasswordInput,
  PasswordInputContainer,
} from "./PasswordField.styles"

interface PasswordFieldProps {
  placeholder: string
  value: string
  onChangeText: (value: string) => void
  editable: boolean
  returnKeyType: "done" | "next"
  autoComplete: "current-password" | "new-password"
  onSubmitEditing: () => void
  accessibilityLabel?: string
}

export const PasswordField = ({
  placeholder,
  value,
  onChangeText,
  editable,
  returnKeyType,
  autoComplete,
  onSubmitEditing,
  accessibilityLabel = "senha",
}: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <PasswordInputContainer>
      <PasswordInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={`${theme.colors.black}99`}
        secureTextEntry={!isVisible}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete={autoComplete}
        returnKeyType={returnKeyType}
        editable={editable}
        onSubmitEditing={onSubmitEditing}
      />

      <Pressable
        onPress={() => setIsVisible((current) => !current)}
        hitSlop={10}
        disabled={!editable}
        accessibilityRole="button"
        accessibilityLabel={
          isVisible ? `Ocultar ${accessibilityLabel}` : `Mostrar ${accessibilityLabel}`
        }
      >
        <Ionicons
          name={isVisible ? "eye-off-outline" : "eye-outline"}
          size={22}
          color={theme.colors.black}
        />
      </Pressable>
    </PasswordInputContainer>
  )
}
