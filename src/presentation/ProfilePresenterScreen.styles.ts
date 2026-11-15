import styled from "styled-components/native";

interface RoleProps {
  isAdmin: boolean;
}

interface ActionProps {
  destructive?: boolean;
}

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const ScrollContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingHorizontal: 20,
  },
})`
  flex: 1;
  width: 100%;
`;

export const Header = styled.View`
  margin-bottom: 28px;
`;

export const Title = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const Subtitle = styled.Text`
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const Section = styled.View`
  margin-bottom: 28px;
`;

export const SectionTitle = styled.Text`
  margin-bottom: 14px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  letter-spacing: 1px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const ApartmentName = styled.Text`
  margin: -4px 0 14px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const UserCard = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 18px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Avatar = styled.View`
  width: 58px;
  height: 58px;
  align-items: center;
  justify-content: center;
  border-radius: 29px;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export const AvatarText = styled.Text`
  color: ${({ theme }) => theme.colors.primaryText};
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const UserInfo = styled.View`
  flex: 1;
  margin-left: 14px;
`;

export const UserName = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const UserEmail = styled.Text`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const RoleBadge = styled.View<RoleProps>`
  align-self: flex-start;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 20px;
  background-color: ${({ theme, isAdmin }) =>
    isAdmin ? theme.colors.primarySoft : theme.colors.track};
`;

export const RoleText = styled.Text<RoleProps>`
  color: ${({ theme, isAdmin }) =>
    isAdmin ? theme.colors.primaryText : theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const OptionButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  padding: 16px 14px;
  margin-bottom: 8px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const OptionIcon = styled.View`
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.track};
`;

export const OptionContent = styled.View`
  flex: 1;
  margin-left: 12px;
`;

export const OptionTitle = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const OptionDescription = styled.Text`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  line-height: 16px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const OptionRight = styled.View`
  margin-left: 8px;
`;

export const MembersContainer = styled.View`
  padding: 4px 14px;
  margin-bottom: 12px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const StateContainer = styled.View`
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
`;

export const StateText = styled.Text`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
  text-align: center;
`;

export const MemberItem = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 12px 0;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.gray_100};
`;

export const MemberAvatar = styled.View`
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  border-radius: 19px;
  background-color: ${({ theme }) => theme.colors.primarySoft};
`;

export const MemberAvatarText = styled.Text`
  color: ${({ theme }) => theme.colors.primaryText};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const MemberInfo = styled.View`
  flex: 1;
  margin-left: 10px;
`;

export const MemberName = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const MemberEmail = styled.Text`
  margin-top: 3px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const MemberRole = styled.Text<RoleProps>`
  color: ${({ theme, isAdmin }) =>
    isAdmin ? theme.colors.primaryText : theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const MemberActions = styled.View`
  align-items: flex-end;
  margin-left: 8px;
  gap: 6px;
`;

export const MemberActionButton = styled.Pressable`
  padding: 4px 0;
`;

export const MemberActionText = styled.Text<ActionProps>`
  color: ${({ theme, destructive }) =>
    destructive ? theme.colors.danger : theme.colors.primaryText};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const InviteContainer = styled.View`
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const InviteModalOverlay = styled.Pressable`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: rgba(0, 0, 0, 0.45);
`;

export const InviteModalContent = styled.Pressable`
  width: 100%;
  max-width: 420px;
  padding: 20px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const InviteModalHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const InviteModalTitle = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const InviteModalCloseButton = styled.Pressable`
  padding: 2px;
`;

export const InviteModalDescription = styled.Text`
  margin-top: 10px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  line-height: 20px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const PasswordForm = styled.View`
  gap: 14px;
  margin-top: 18px;
`;

export const PasswordField = styled.View``;

export const PasswordLabel = styled.Text`
  margin-bottom: 6px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;

export const PasswordInputContainer = styled.View`
  flex-direction: row;
  align-items: center;
  min-height: 52px;
  padding-right: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray_100};
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const PasswordInput = styled.TextInput`
  flex: 1;
  min-height: 50px;
  padding: 0 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const PasswordToggleButton = styled.Pressable`
  padding: 8px 0 8px 8px;
`;

export const PasswordErrorText = styled.Text`
  margin-top: 5px;
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const PasswordSubmitButton = styled.Pressable`
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 18px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export const PasswordSubmitText = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const InviteCode = styled.Text`
  margin: 16px 0;
  padding: 14px;
  border-width: 1px;
  border-style: dashed;
  border-color: ${({ theme }) => theme.colors.primary};
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  letter-spacing: 3px;
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const InviteButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export const InviteButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const LogoutButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const LogoutText = styled.Text`
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const LeaveButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin-bottom: 8px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const LeaveText = styled.Text`
  flex: 1;
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;
