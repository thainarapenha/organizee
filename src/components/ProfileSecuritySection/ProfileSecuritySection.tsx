import { Ionicons } from "@expo/vector-icons";

import theme from "@/theme/lightTheme";
import {
  OptionButton,
  OptionContent,
  OptionDescription,
  OptionIcon,
  OptionRight,
  OptionTitle,
  Section,
  SectionTitle,
} from "./ProfileSecuritySection.styles";

interface ProfileSecuritySectionProps {
  disabled: boolean;
  onChangePassword: () => void;
}

export const ProfileSecuritySection = ({
  disabled,
  onChangePassword,
}: ProfileSecuritySectionProps) => (
  <Section>
    <SectionTitle>SEGURANÇA</SectionTitle>
    <OptionButton disabled={disabled} onPress={onChangePassword}>
      <OptionIcon>
        <Ionicons name="lock-closed-outline" size={22} color={theme.colors.success} />
      </OptionIcon>
      <OptionContent>
        <OptionTitle>Alterar senha</OptionTitle>
        <OptionDescription>Atualize a senha usada para acessar sua conta.</OptionDescription>
      </OptionContent>
      <OptionRight>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.muted} />
      </OptionRight>
    </OptionButton>
  </Section>
);
