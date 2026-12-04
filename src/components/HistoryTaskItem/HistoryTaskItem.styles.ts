import styled from "styled-components/native"

export const Container = styled.View`
  width: 100%;
  min-height: 92px;

  flex-direction: row;
  align-items: center;

  margin-vertical: 4px;
  padding-right: 4%;

  border-radius: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.gray_50};

  background-color: ${({ theme }) => theme.colors.white};
`

export const SideBar = styled.View`
  width: 8px;
  align-self: stretch;
  margin-right: 12px;

  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;

  background-color: ${({ theme }) => theme.colors.success};
`

export const InfoContainer = styled.View`
  flex: 1;
  justify-content: center;
`

export const Room = styled.Text`
  color: ${({ theme }) => theme.colors.gray_500};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`

export const Title = styled.Text`
  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.bold};
`

export const Date = styled.Text`
  margin-top: 4px;

  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`

export const DetailsContainer = styled.View`
  align-items: flex-end;
  justify-content: center;

  margin-left: 8px;
`

export const Status = styled.Text`
  color: ${({ theme }) => theme.colors.success};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`

export const Responsible = styled.Text`
  margin-top: 4px;

  color: ${({ theme }) => theme.colors.gray_500};
  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`