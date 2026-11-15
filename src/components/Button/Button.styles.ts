
import styled, { css } from "styled-components/native";

type ButtonVariant = "filled" | "outline";

type ButtonStyleProps = {
  variant: ButtonVariant;
  disabled?: boolean;
};

export const Container = styled.TouchableOpacity<ButtonStyleProps>`
  width: 100%;
  height: 48px;

  border-radius: ${({ theme }) => theme.radii.button}px;

  align-items: center;
  justify-content: center;

  ${({ theme, variant, disabled }) =>
    disabled
      ? css`
          background-color: ${theme.colors.gray_100};
          border-width: 1px;
          border-color: ${theme.colors.gray_300};
        `
      : variant === "filled"
        ? css`
            background-color: ${theme.colors.primary};
            border-width: 1px;
            border-color: ${theme.colors.primary};
          `
        : css`
            background-color: transparent;
            border-width: 1px;
            border-color: ${theme.colors.primary};
          `}
`;

export const Text = styled.Text<ButtonStyleProps>`
  font-size: ${({ theme }) => theme.font_size.md}px;
  font-weight: 600;

  color: ${({ theme, variant, disabled }) =>
    disabled
      ? theme.colors.gray_500
      : variant === "filled"
        ? theme.colors.black
        : theme.colors.primary};
`;
