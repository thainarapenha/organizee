import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const HeaderContainer = styled.View`
  padding: 4% 8% 0;
`;

export const Content = styled.View`
  flex: 1;
  padding: 0 8% 0;
  height: 85%;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const TitleContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const TitleTextContainer = styled.View`
  flex: 1;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.font_size.xxl}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.black};
`;

export const Subtitle = styled.Text`
  margin-top: 6px;

  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.black};
`;

export const FilterButton = styled.TouchableOpacity`
  width: 46px;
  height: 46px;

  margin-left: 16px;

  border-radius: ${({ theme }) => theme.radii.button}px;

  align-items: center;
  justify-content: center;

  background-color: ${({ theme }) => theme.colors.primary};
`;

export const List = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    paddingBottom: 80,
  },
})`
  flex: 1;
  width: 100%;
  margin-top: 28px;
`;

export const Section = styled.View`
  width: 100%;
  margin-bottom: 24px;
`;

export const SectionTitle = styled.Text`
  margin-bottom: 12px;

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: 600;

  color: ${({ theme }) => theme.colors.black};
`;

export const TaskList = styled.View`
  gap: 10px;
`;

export const EmptyMessage = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.gray_500};
  text-align: center;
  padding: 20px 0;
`;

export const ErrorMessage = styled.Text`
  margin-top: 32px;

  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.danger};
  text-align: center;
`;

export const LoadMoreButton = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;

  min-height: 44px;
  margin: 8px 0 24px;
  border-radius: ${({ theme }) => theme.radii.button}px;

  background-color: ${({ theme }) => theme.colors.primary};
`;

export const LoadMoreText = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.black};
`;
