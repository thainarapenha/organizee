import styled from "styled-components/native"

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};

  align-items: center;
  justify-content: center;

  padding: 0 6%;
`

export const Banner = styled.Image`
  width: 75%;
  height: 38%;

  resize-mode: contain;
`

export const Content = styled.View`
  width: 100%;

  align-items: center;
  margin-top: 16px;
`

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.font_size.xxl}px;
  font-weight: 700;
  text-align: center;
  color: ${({ theme }) => theme.colors.black};
`

export const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.font_size.sm}px;
  text-align: center;
  margin-top: 8px;
  color: ${({ theme }) => theme.colors.black};
`

export const ButtonsContainer = styled.View`
  width: 100%;
  gap: 12px;
  margin-top: 24px;
`