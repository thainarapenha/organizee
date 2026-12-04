import styled from "styled-components/native";

export const Container = styled.TouchableOpacity<{ selected: boolean }>`
  width: 32%;
  height: 84px;

  flex-direction: column;

  align-items: center;
  justify-content: center;

  padding: 8px 4px;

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
  margin-bottom: 4px;
`;

export const Label = styled.Text<{ selected: boolean }>`
  font-size: ${({ theme }) => theme.font_size.md}px;

  text-align: center;

  color: ${({ theme, selected }) =>
    selected
      ? theme.colors.white
      : theme.colors.black};
`;
