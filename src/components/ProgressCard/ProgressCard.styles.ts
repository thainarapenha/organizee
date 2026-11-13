import styled from "styled-components/native";


export const Container = styled.View`
  z-index: 2;

  width: 90%;
  padding: 20px;
  margin-top: 2%;

  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.primary};

  elevation: 5;

  shadow-color: ${({ theme }) => theme.colors.black};
  shadow-offset: 0px 3px;
  shadow-opacity: 0.1;
  shadow-radius: 8px;
`;

export const HeaderTitle = styled.Text`
  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const ProgressSubtitle = styled.Text`
  margin-top: 6px;

  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const ProgressValue = styled.Text`
  position: absolute;

  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const HeaderContainer = styled.View`
  flex: 1;
`;

export const ProgressContainer = styled.View`
  width: 76px;
  height: 76px;

  align-items: center;
  justify-content: center;
`;
