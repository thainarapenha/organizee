import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const FormScroll = styled.ScrollView`
  flex: 1;
`;

export const ContainerForm = styled.View`
  width: 100%;
  gap: 16px;
  padding-bottom: 120px;
  padding: 6% 6% 6%;
`;

export const ButtonContainer = styled.View`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  padding: 16px 5%;
`;

export const HeaderButton = styled.TouchableOpacity`
  width: 46px;
  height: 46px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.gray_100};
`;

export const Label = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: ${({ theme }) => theme.font_weight.medium};
  color: ${({ theme }) => theme.colors.black};
`;

export const TitleInput = styled.TextInput`
  height: 48px;
  padding: 0 16px;

  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.black};
  border-radius: 8px;

  background-color: ${({ theme }) => theme.colors.white};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const SelectionGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  row-gap: 10px;
`;
