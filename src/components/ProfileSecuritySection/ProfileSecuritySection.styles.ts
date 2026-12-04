import styled from "styled-components/native"

export const Section = styled.View`
  margin-bottom: 28px;
  border-radius: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray_50};
`

export const SectionTitle = styled.Text`
  margin-bottom: 14px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  letter-spacing: 1px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const OptionButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  padding: 16px 14px;
  margin-bottom: 8px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.surface};
`

export const OptionIcon = styled.View`
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.gray_100};
`

export const OptionContent = styled.View`
  flex: 1;
  margin-left: 12px;
`

export const OptionTitle = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const OptionDescription = styled.Text`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.ssm}px;
  line-height: 16px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const OptionRight = styled.View`
  margin-left: 8px;
`