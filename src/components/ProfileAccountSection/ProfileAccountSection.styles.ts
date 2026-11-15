import styled from "styled-components/native";

interface RoleProps { isAdmin: boolean; }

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
  background-color: ${({ theme, isAdmin }) => isAdmin ? theme.colors.primarySoft : theme.colors.track};
`;
export const RoleText = styled.Text<RoleProps>`
  color: ${({ theme, isAdmin }) => isAdmin ? theme.colors.primaryText : theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;
