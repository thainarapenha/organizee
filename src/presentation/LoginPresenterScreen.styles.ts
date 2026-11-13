
import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Content = styled.View`
  flex: 1;
  padding: 18px 8%;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.font_size.xxl}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.black};
`;

export const Subtitle = styled.Text`
  margin-top: 8px;
  font-size: ${({ theme }) => theme.font_size.md}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const Form = styled.View`
  width: 100%;
  gap: 16px;
  margin-top: 32px;
`;

export const FieldContainer = styled.View`
  width: 100%;
`;

export const Label = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  color: ${({ theme }) => theme.colors.black};
  margin-bottom: 8px;
`;

export const Input = styled.TextInput`
  height: 58px;
  padding: 0 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.black};
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const PasswordInputContainer = styled.View`
  width: 100%;
  height: 58px;
  flex-direction: row;
  align-items: center;
  padding-right: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.black};
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const PasswordInput = styled.TextInput`
  flex: 1;
  height: 100%;
  padding: 0 16px;
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const ButtonContainer = styled.View`
  margin-top: 24px;
  gap: 12px;
`;
