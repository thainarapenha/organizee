import { Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import theme from "@/theme/lightTheme";
import {
  InviteButton,
  InviteButtonText,
  InviteCode,
  InviteModalCloseButton,
  InviteModalContent,
  InviteModalDescription,
  InviteModalHeader,
  InviteModalOverlay,
  InviteModalTitle,
} from "./InviteCodeModal.styles";

interface InviteCodeModalProps {
  visible: boolean;
  inviteCode: string | null;
  onClose: () => void;
  onCopy: () => void;
}

export const InviteCodeModal = ({
  visible,
  inviteCode,
  onClose,
  onCopy,
}: InviteCodeModalProps) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <InviteModalOverlay onPress={onClose}>
      <InviteModalContent onPress={(event) => event.stopPropagation()}>
        <InviteModalHeader>
          <InviteModalTitle>Código de convite</InviteModalTitle>
          <InviteModalCloseButton onPress={onClose} accessibilityLabel="Fechar modal de convite">
            <Ionicons name="close" size={24} color={theme.colors.muted} />
          </InviteModalCloseButton>
        </InviteModalHeader>
        <InviteModalDescription>
          Compartilhe este código com quem deseja convidar para o apartamento.
        </InviteModalDescription>
        {inviteCode && <InviteCode>{inviteCode}</InviteCode>}
        <InviteButton onPress={onCopy}>
          <Ionicons name="copy-outline" size={18} color={theme.colors.black} />
          <InviteButtonText>Copiar código</InviteButtonText>
        </InviteButton>
      </InviteModalContent>
    </InviteModalOverlay>
  </Modal>
);
