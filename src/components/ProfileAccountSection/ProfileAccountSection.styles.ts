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

export const Avatar = styled.View`
  width: 58px;
  height: 58px;
  align-items: center;
  justify-content: center;
  border-radius: 29px;
  background-color: ${({ theme }) => theme.colors.primarySoft};
`;

export const AvatarText = styled.Text`
  color: ${({ theme }) => theme.colors.primaryText};
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const UserCard = styled.View`
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
`

export const UserInfo = styled.View`
  align-items: center;
  justify-content: center;
  margin-top: 12px;
`

export const UserName = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-family: ${({ theme }) => theme.font_family.bold};
  text-align: center;
`

export const UserEmail = styled.Text`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.gray_500};
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.regular};
  text-align: center;
`

export const RoleBadge = styled.View<RoleProps>`
  align-self: center;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 4px;
  background-color: ${({ theme }) => theme.colors.primary};
`

export const RoleText = styled.Text<RoleProps>`
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`;
