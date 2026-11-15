import styled from "styled-components/native";

export const Container = styled.View`
  width: 100%;
`;

export const Label = styled.Text`
  margin-bottom: 8px;
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: ${({ theme }) => theme.font_weight.medium};
  color: ${({ theme }) => theme.colors.black};
`;

export const DropdownButton = styled.TouchableOpacity`
  height: 58px;
  padding: 0 16px;

  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.black};
  border-radius: 8px;

  background-color: ${({ theme }) => theme.colors.white};

  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const DropdownText = styled.Text<{ selected: boolean }>`
  font-size: ${({ theme }) => theme.font_size.sm}px;

  color: ${({ theme, selected }) =>
    selected
      ? theme.colors.black
      : theme.colors.black};
`;

export const ModalOverlay = styled.View`
  flex: 1;
  justify-content: flex-end;
  background-color: ${({ theme }) => `${theme.colors.black}66`};
`;

export const ModalContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.white};

  border-top-left-radius: 20px;
  border-top-right-radius: 20px;

  padding: 20px;
`;

export const ModalHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 16px;
`;

export const ModalTitle = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.black};
`;

export const CloseButton = styled.TouchableOpacity`
  padding: 4px;
`;

export const CloseText = styled.Text`
  font-size: ${({ theme }) => theme.font_size.lg}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const ConfirmButton = styled.TouchableOpacity`
  height: 48px;

  align-items: center;
  justify-content: center;

  border-radius: ${({ theme }) => theme.radii.button}px;

  background-color: ${({ theme }) => theme.colors.primary};

  margin-top: 16px;
`;

export const ConfirmText = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.white};
`;
