import { Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import theme from "@/theme/lightTheme";
import type { PasswordErrors } from "@/utils/password";
import {
  InviteModalCloseButton,
  InviteModalContent,
  InviteModalDescription,
  InviteModalHeader,
  InviteModalOverlay,
  InviteModalTitle,
  PasswordErrorText,
  PasswordField,
  PasswordForm,
  PasswordInput,
  PasswordInputContainer,
  PasswordLabel,
  PasswordSubmitButton,
  PasswordSubmitText,
  PasswordToggleButton,
} from "./PasswordChangeModal.styles";

interface PasswordChangeModalProps {
  visible: boolean;
  currentPassword: string;
  newPassword: string;
  passwordConfirmation: string;
  errors: PasswordErrors;
  isChanging: boolean;
  showCurrentPassword: boolean;
  showNewPassword: boolean;
  showPasswordConfirmation: boolean;
  onCurrentPasswordChange: (value: string) => void;
  onNewPasswordChange: (value: string) => void;
  onPasswordConfirmationChange: (value: string) => void;
  onToggleCurrentPassword: () => void;
  onToggleNewPassword: () => void;
  onTogglePasswordConfirmation: () => void;
  onClose: () => void;
  onSubmit: () => void;
}

export const PasswordChangeModal = ({
  visible,
  currentPassword,
  newPassword,
  passwordConfirmation,
  errors,
  isChanging,
  showCurrentPassword,
  showNewPassword,
  showPasswordConfirmation,
  onCurrentPasswordChange,
  onNewPasswordChange,
  onPasswordConfirmationChange,
  onToggleCurrentPassword,
  onToggleNewPassword,
  onTogglePasswordConfirmation,
  onClose,
  onSubmit,
}: PasswordChangeModalProps) => {
  const fields = [
    {
      label: "Senha atual",
      value: currentPassword,
      onChangeText: onCurrentPasswordChange,
      visible: showCurrentPassword,
      onToggle: onToggleCurrentPassword,
      error: errors.currentPassword,
      autoComplete: "current-password" as const,
      showLabel: showCurrentPassword ? "Ocultar senha atual" : "Mostrar senha atual",
    },
    {
      label: "Nova senha",
      value: newPassword,
      onChangeText: onNewPasswordChange,
      visible: showNewPassword,
      onToggle: onToggleNewPassword,
      error: errors.newPassword,
      autoComplete: "new-password" as const,
      showLabel: showNewPassword ? "Ocultar nova senha" : "Mostrar nova senha",
    },
    {
      label: "Confirmar nova senha",
      value: passwordConfirmation,
      onChangeText: onPasswordConfirmationChange,
      visible: showPasswordConfirmation,
      onToggle: onTogglePasswordConfirmation,
      error: errors.confirmation,
      autoComplete: "new-password" as const,
      showLabel: showPasswordConfirmation
        ? "Ocultar confirmação da senha"
        : "Mostrar confirmação da senha",
    },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <InviteModalOverlay onPress={onClose}>
        <InviteModalContent onPress={(event) => event.stopPropagation()}>
          <InviteModalHeader>
            <InviteModalTitle>Alterar senha</InviteModalTitle>
            <InviteModalCloseButton
              disabled={isChanging}
              onPress={onClose}
              accessibilityLabel="Fechar formulário de alteração de senha"
            >
              <Ionicons name="close" size={24} color={theme.colors.muted} />
            </InviteModalCloseButton>
          </InviteModalHeader>
          <InviteModalDescription>
            Informe sua senha atual e escolha uma nova senha com pelo menos 8 caracteres.
          </InviteModalDescription>
          <PasswordForm>
            {fields.map((field) => (
              <PasswordField key={field.label}>
                <PasswordLabel>{field.label}</PasswordLabel>
                <PasswordInputContainer>
                  <PasswordInput
                    value={field.value}
                    onChangeText={field.onChangeText}
                    secureTextEntry={!field.visible}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete={field.autoComplete}
                    editable={!isChanging}
                  />
                  <PasswordToggleButton
                    disabled={isChanging}
                    onPress={field.onToggle}
                    accessibilityLabel={field.showLabel}
                  >
                    <Ionicons
                      name={field.visible ? "eye-off-outline" : "eye-outline"}
                      size={21}
                      color={theme.colors.muted}
                    />
                  </PasswordToggleButton>
                </PasswordInputContainer>
                {field.error && <PasswordErrorText>{field.error}</PasswordErrorText>}
              </PasswordField>
            ))}
          </PasswordForm>
          <PasswordSubmitButton disabled={isChanging} onPress={onSubmit}>
            <PasswordSubmitText>
              {isChanging ? "Alterando..." : "Alterar senha"}
            </PasswordSubmitText>
          </PasswordSubmitButton>
        </InviteModalContent>
      </InviteModalOverlay>
    </Modal>
  );
};
