// Keep the color values in sync with src/styles/tokens.css.
export const emailTheme = {
  colors: {
    color1: "#FF5A36",
    color2: "#073B3A",
    color3: "#142332",
    bg1: "#F6F0E6",
    bgwhite: "#FFFFFF",
    textdark: "#5E5E5E",
    textlight: "#D0D5DD",
  },
  fontFamily: "Arial, Helvetica, sans-serif",
  fontSize: {
    body: "16px",
    small: "14px",
    heading: "24px",
  },
  fontWeight: {
    regular: 400,
    semibold: 600,
  },
  lineHeight: {
    body: "1.6",
    heading: "1.3",
  },
  spacing: {
    page: "24px",
    card: "32px",
    stack: "16px",
    small: "8px",
    buttonHorizontal: "24px",
  },
  containerMaxWidth: "600px",
  buttonMinHeight: "44px",
  cardRadius: "8px",
  buttonRadius: "6px",
} as const;
