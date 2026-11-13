import styled from "styled-components/native";
import theme from "@/theme/lightTheme";

export const Container = styled.View`
  flex: 1;
  background-color: ${theme.colors.surface};
`;

export const Content = styled.View`
  flex: 1;
  padding: 24px;
  padding-top: 32px;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-weight: 700;
  color: ${theme.colors.black};
  margin-bottom: 12px;
`;

export const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  line-height: 22px;
  color: ${theme.colors.muted};
  margin-bottom: 36px;
`;

export const Form = styled.View`
  gap: 20px;
`;

export const FieldContainer = styled.View`
  gap: 10px;
`;

export const Label = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: 600;
  color: ${theme.colors.black};
`;

export const Input = styled.TextInput`
  height: 56px;
  padding: 0 16px;
  border-width: 1px;
  border-color: ${theme.colors.gray_100};
  border-radius: 10px;
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-weight: 600;
  letter-spacing: 2px;
`;

export const HelperText = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  line-height: 19px;
  color: ${theme.colors.muted};
`;

export const InfoContainer = styled.View`
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
  padding: 14px;
  margin-top: 24px;
  border-radius: 10px;
  background-color: ${theme.colors.background};
`;

export const InfoText = styled.Text`
  flex: 1;
  font-size: ${({ theme }) => theme.font_size.sm}px;
  line-height: 19px;
  color: ${theme.colors.muted};
`;

export const ButtonContainer = styled.View`
  margin-top: auto;
  padding-top: 32px;
  padding-bottom: 24px;
`;