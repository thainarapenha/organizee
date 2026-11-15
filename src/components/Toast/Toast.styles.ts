import styled from "styled-components/native";

export const Container = styled.View`
  position: absolute;
  top: 60px;
  right: 20px;
  left: 20px;
  z-index: 10;

  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-height: 48px;
  padding: 12px 16px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.success};
  elevation: 4;
  shadow-color: ${({ theme }) => theme.colors.black};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.15;
  shadow-radius: 5px;
`;

export const Message = styled.Text`
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.semibold};
  text-align: center;
`;
