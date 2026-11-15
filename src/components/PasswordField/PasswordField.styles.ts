import styled from "styled-components/native"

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
`

export const PasswordInput = styled.TextInput`
  flex: 1;
  height: 100%;

  padding: 0 16px;

  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`
