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
`

export const InviteButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.primary};
`

export const InviteButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`