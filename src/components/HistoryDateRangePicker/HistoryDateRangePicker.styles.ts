import styled from "styled-components/native";


export const ClearSelectionButton = styled.TouchableOpacity`
  align-self: flex-start;

  margin-top: 12px;
  padding-vertical: 4px;
`;

export const ClearSelectionText = styled.Text`
  color: ${({ theme }) => theme.colors.gray_500};
  font-size: ${({ theme }) => theme.font_size.sm}px;
`;

export const ConfirmButtonContainer = styled.View`
  margin-top: 16px;
`;
