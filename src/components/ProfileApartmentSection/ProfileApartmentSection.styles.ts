import styled from "styled-components/native";

interface RoleProps { isAdmin: boolean; }
interface ActionProps { destructive?: boolean; }

export const Section = styled.View`margin-bottom: 28px;`;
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
export const OptionButton = styled.Pressable`
  flex-direction: row; align-items: center; padding: 16px 14px; margin-bottom: 8px;
  border-radius: 14px; background-color: ${({ theme }) => theme.colors.surface};
`;
export const OptionIcon = styled.View`
  width: 42px; height: 42px; align-items: center; justify-content: center;
  border-radius: 12px; background-color: ${({ theme }) => theme.colors.track};
`;
export const OptionContent = styled.View`flex: 1; margin-left: 12px;`;
export const OptionTitle = styled.Text`
  color: ${({ theme }) => theme.colors.text}; font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;
export const OptionDescription = styled.Text`
  margin-top: 4px; color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px; line-height: 16px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;
export const OptionRight = styled.View`margin-left: 8px;`;
export const MembersContainer = styled.View`
  padding: 4px 14px; margin-bottom: 12px; border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.surface};
`;
export const StateText = styled.Text`
  color: ${({ theme }) => theme.colors.muted}; font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular}; text-align: center;
`;
export const MemberItem = styled.View`
  flex-direction: row; align-items: center; padding: 12px 0;
  border-bottom-width: 1px; border-bottom-color: ${({ theme }) => theme.colors.gray_100};
`;
export const MemberAvatar = styled.View`
  width: 38px; height: 38px; align-items: center; justify-content: center;
  border-radius: 19px; background-color: ${({ theme }) => theme.colors.primarySoft};
`;
export const MemberAvatarText = styled.Text`
  color: ${({ theme }) => theme.colors.primaryText}; font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;
export const MemberInfo = styled.View`flex: 1; margin-left: 10px;`;
export const MemberName = styled.Text`
  color: ${({ theme }) => theme.colors.text}; font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;
export const MemberEmail = styled.Text`
  margin-top: 3px; color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px; font-family: ${({ theme }) => theme.font_family.regular};
`;
export const MemberRole = styled.Text<RoleProps>`
  color: ${({ theme, isAdmin }) => isAdmin ? theme.colors.primaryText : theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px; font-family: ${({ theme }) => theme.font_family.semibold};
`;
export const MemberActions = styled.View`align-items: flex-end; margin-left: 8px; gap: 6px;`;
export const MemberActionButton = styled.Pressable`padding: 4px 0;`;
export const MemberActionText = styled.Text<ActionProps>`
  color: ${({ theme, destructive }) => destructive ? theme.colors.danger : theme.colors.primaryText};
  font-size: ${({ theme }) => theme.font_size.ssm}px; font-family: ${({ theme }) => theme.font_family.semibold};
`;
