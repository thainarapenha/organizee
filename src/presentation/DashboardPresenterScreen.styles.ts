import styled from "styled-components/native";

interface TabProps {
  isActive: boolean;
}

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    paddingTop: 56,
    paddingBottom: 140,
    paddingHorizontal: 20,
  },
})`
  flex: 1;
  width: 100%;
`;

export const MonthButton = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;

export const MonthText = styled.Text`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const Tabs = styled.View`
  flex-direction: row;
  margin-top: 16px;
  padding: 4px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.gray_100};
`;

export const TabButton = styled.Pressable<TabProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 0;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme, isActive }) =>
    isActive ? theme.colors.surface : "transparent"};
`;

export const TabText = styled.Text<TabProps>`
  color: ${({ theme, isActive }) =>
    isActive ? theme.colors.text : theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const TabCount = styled.Text<TabProps>`
  color: ${({ theme, isActive }) =>
    isActive ? theme.colors.text : theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const SectionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 24px;
  margin-bottom: 12px;
`;

export const SectionLabel = styled.Text`
  flex: 1;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  letter-spacing: 1px;
  font-family: ${({ theme }) => theme.font_family.bold};
`;

export const EmptyText = styled.Text`
  margin-top: 32px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const MonthHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`

export const DashboardHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`

export const Greeting = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-size: ${({ theme }) => theme.font_size.xl}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const ConfigButton = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
`

export const AddTaskButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 8px 8px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.primary};
`

export const AddTaskText = styled.Text`
  margin-left: 4px;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`

export const SeeTaskButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.text};
  background-color: transparent;
`

export const SeeTaskText = styled.Text`
  margin-right: 4px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`