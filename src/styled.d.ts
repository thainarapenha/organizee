import "styled-components/native";

declare module "styled-components/native" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      success: string;
      danger: string;
      warning: string;
      secondary: string;
      info: string;
      black: string;
      white: string;
      gray_50: string;
      gray_100: string;
      gray_300: string;
      gray_500: string;

      background: string;
      surface: string
      text: string;
      muted: string;
      track: string;
      primarySoft: string;
      primaryBorder: string;
      primaryText: string;
      dangerSoft: string;
    };

    font_family: {
      regular: string;
      medium: string;
      semibold: string;
      bold: string;
    };

    font_size: {
      ssm: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      xxxl: number;
    };

    font_weight: {
      regular: string;
      medium: string;
      semibold: string;
      bold: string;
    };

    radii: {
      button: number;
    };
  }
}
