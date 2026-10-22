import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export const HeaderContainer = styled.View`
  width: 100%;

  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;

  padding: 48px 6% 32px;
`;

export const HeaderTextContainer = styled.View`
  flex: 1;
  justify-content: center;
`;

export const Title = styled.Text`
  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const Subtitle = styled.Text`
  margin-top: 4px;

  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const UserImage = styled.Image`
  width: 46px;
  height: 46px;

  border-radius: 28px;
`;

export const ContainerText = styled.View`
  position: relative;
  bottom: 0;

  width: 100%;
  height: 85%;

  padding: 8% 8%;

  border-top-left-radius: 22px;
  border-top-right-radius: 22px;

  background-color: ${({ theme }) => theme.colors.white};
`;

export const TitleSection = styled.Text`
  margin-bottom: 16px;

  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const ScrollContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    paddingBottom: 80,
  },
})`
  flex: 1;
  width: 100%;
`;

export const ContainerInfo = styled.View`
  width: 100%;
  gap: 16px;
`;