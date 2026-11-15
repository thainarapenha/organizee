import styled from "styled-components/native";


export const ClearSelectionButton = styled.TouchableOpacity`
  width: 100%;
  height: 48px;

  justify-content: center;
  align-items: center;
  align-self: center;

  margin-top: 12px;
  padding-vertical: 4px;

  border-width: 1px;
  border-radius: ${({ theme }) => theme.radii.button}px;
`;

export const ClearSelectionText = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.sm}px;
`;

export const ConfirmButtonContainer = styled.View`
  margin-top: 16px;
`;
