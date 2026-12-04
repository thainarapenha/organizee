import styled from "styled-components/native";

export const Container = styled.TouchableOpacity`
  width: 100%;
  height:76px;

  padding: 0 4% 0;
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.Text`
  top: 12px;

  margin-left: 14px;
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`;
