import styled from "styled-components/native";

interface SelectedProps {
  isSelected: boolean;
}

export const CalendarContainer = styled.View`
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  padding: 8px;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme }) => theme.colors.surface};

  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray_100};
`;

export const DayButton = styled.View<SelectedProps>`
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 0;
  border-radius: ${({ theme }) => theme.radii.button}px;
  background-color: ${({ theme, isSelected }) =>
    isSelected ? theme.colors.primary : "transparent"};
`;

export const DayLabel = styled.Text<SelectedProps>`
  color: ${({ theme, isSelected }) =>
    isSelected ? theme.colors.white : theme.colors.muted};
  font-size: 11px;
  letter-spacing: 0.6px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const DayNumber = styled.Text<SelectedProps>`
  color: ${({ theme, isSelected }) =>
    isSelected ? theme.colors.white : theme.colors.text};
  font-size: 18px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const TodayDot = styled.View<SelectedProps>`
  width: 4px;
  height: 4px;
  border-radius: 2px;
  background-color: ${({ theme, isSelected }) =>
    isSelected ? theme.colors.white : theme.colors.primary};
`