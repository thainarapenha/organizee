import styled from "styled-components/native"

export const InviteModalOverlay = styled.Pressable`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: rgba(0, 0, 0, 0.45);
`

export const InviteModalContent = styled.Pressable`
  width: 100%;
  max-width: 420px;
  padding: 20px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.colors.surface};
`

export const InviteModalHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

export const InviteModalTitle = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const InviteModalCloseButton = styled.Pressable`
  padding: 2px;
`

export const InviteModalDescription = styled.Text`
  margin-top: 10px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  line-height: 20px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const PasswordForm = styled.View`
  gap: 14px;
  margin-top: 18px;
`

export const PasswordField = styled.View``

export const PasswordLabel = styled.Text`
  margin-bottom: 6px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
`

export const PasswordInputContainer = styled.View`
  flex-direction: row;
  align-items: center;
  min-height: 52px;
  padding-right: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray_100};
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.background};
`

export const PasswordInput = styled.TextInput`
  flex: 1;
  min-height: 50px;
  padding: 0 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const PasswordToggleButton = styled.Pressable`
  padding: 8px 0 8px 8px;
`

export const PasswordErrorText = styled.Text`
  margin-top: 5px;
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const PasswordSubmitButton = styled.Pressable`
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 18px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.primary};
`

export const PasswordSubmitText = styled.Text`
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`