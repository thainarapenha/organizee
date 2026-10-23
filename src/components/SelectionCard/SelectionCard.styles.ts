import styled from "styled-components/native";

export const Container = styled.TouchableOpacity<{ selected: boolean }>`
  width: 48%;
  height: 48px;

  flex-direction: row;

  align-items: center;
  justify-content: center;

  padding: 0 10px;

  border-width: 1px;
  border-radius: 8px;

  border-color: ${({ theme, selected }) =>
    selected
      ? theme.colors.primary
      : theme.colors.black};

  background-color: ${({ theme, selected }) =>
    selected
      ? theme.colors.primary
      : theme.colors.white};
`;

export const IconContainer = styled.View`
  margin-right: 8%;
`;

export const Label = styled.Text<{ selected: boolean }>`
  font-size: ${({ theme }) => theme.font_size.md}px;

  color: ${({ theme, selected }) =>
    selected
      ? theme.colors.black
      : theme.colors.black};
`;
