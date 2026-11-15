import styled from "styled-components/native";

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
  padding: 20px 0;
  font-size: ${({ theme }) => theme.font_size.sm}px;
  color: ${({ theme }) => theme.colors.gray_500};
  text-align: center;
`;
