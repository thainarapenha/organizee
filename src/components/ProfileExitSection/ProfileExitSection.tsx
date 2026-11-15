import { Ionicons } from "@expo/vector-icons";

import theme from "@/theme/lightTheme";
import {
  LeaveButton,
  LeaveText,
  LogoutButton,
  LogoutText,
  Section,
  SectionTitle,
} from "./ProfileExitSection.styles";

interface ProfileExitSectionProps {
  hasApartment: boolean;
  isActionInProgress: boolean;
  isLeavingApartment: boolean;
  onLeaveApartment: () => void;
  onLogout: () => void;
}

export const ProfileExitSection = ({
  hasApartment,
  isActionInProgress,
  isLeavingApartment,
  onLeaveApartment,
  onLogout,
}: ProfileExitSectionProps) => (
  <Section>
    <SectionTitle>SAIR</SectionTitle>
    {hasApartment && (
      <LeaveButton disabled={isActionInProgress} onPress={onLeaveApartment}>
        <Ionicons name="exit-outline" size={22} color={theme.colors.danger} />
        <LeaveText>
          {isLeavingApartment ? "Saindo do apartamento..." : "Sair do apartamento"}
        </LeaveText>
      </LeaveButton>
    )}
    <LogoutButton onPress={onLogout}>
      <Ionicons name="log-out-outline" size={22} color={theme.colors.danger} />
      <LogoutText>Sair da conta</LogoutText>
    </LogoutButton>
  </Section>
);
