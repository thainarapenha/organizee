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
  border-color: ${({ theme, disabled }) =>
    disabled ? theme.colors.gray_300 : theme.colors.black};
  border-radius: 8px;

  background-color: ${({ theme, disabled }) =>
    disabled ? theme.colors.gray_100 : theme.colors.white};

  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const DropdownText = styled.Text<{ selected: boolean; disabled?: boolean }>`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme, disabled }) =>
    disabled ? theme.colors.gray_500 : theme.colors.black};
`;

export const ModalOverlay = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 24px;

  background-color: rgba(0, 0, 0, 0.35);
`;

export const OptionsContainer = styled.View`
  width: 100%;
  max-height: 300px;

  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.black};
  border-radius: 12px;

  background-color: ${({ theme }) => theme.colors.white};

  overflow: hidden;

  elevation: 8;
`;

export const Option = styled.TouchableOpacity`
  min-height: 50px;
  padding: 14px 16px;
  justify-content: center;
`;

export const OptionText = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`;