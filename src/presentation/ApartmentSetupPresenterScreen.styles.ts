import styled from "styled-components/native";
import theme from "@/theme/lightTheme";

export const Container = styled.View`
  flex: 1;
  background-color: ${theme.colors.surface};
`;

export const ScrollContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    flexGrow: 1,
  },
})``;

export const Content = styled.View`
  flex: 1;
  padding: 24px;
  justify-content: center;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-weight: 700;
  color: ${theme.colors.black};
  margin-bottom: 12px;
`;

export const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.font_size.md}px;
  line-height: 22px;
  color: ${theme.colors.muted};
  margin-bottom: 32px;
`;

export const OptionsContainer = styled.View`
  gap: 16px;
`;

export const OptionCard = styled.Pressable`
  padding: 20px;
  border-radius: 16px;
  background-color: ${theme.colors.background};
  border-width: 1px;
  border-color: ${theme.colors.gray_50};
  gap: 18px;
`;

export const IconContainer = styled.View<{
  variant: "create" | "join";
}>`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${({ variant }) =>
    variant === "create"
      ? theme.colors.primary
      : theme.colors.secondary};
`;

export const OptionContent = styled.View`
  gap: 8px;
`;

export const OptionTitle = styled.Text`
  font-size: ${({ theme }) => theme.font_size.lg}px;
  font-weight: 700;
  color: ${theme.colors.black};
`;

export const OptionDescription = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  line-height: 21px;
  color: ${theme.colors.muted};
`;

export const OptionFooter = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
`;

export const OptionAction = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-weight: 700;
  color: ${theme.colors.black};
`;