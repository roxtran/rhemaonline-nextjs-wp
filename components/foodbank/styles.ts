import styled, { css } from "styled-components";

export const FB_COLORS = {
  blue: "#005495",
  blueDark: "#003F70",
  violet: "#402C57",
  violetLight: "#57446D",
  heroStart: "#0B2545",
  heroMid: "#10325A",
  heroEnd: "#3B74A6",
  silver: "#A7A9AB",
  placeholderBg: "#DCDCDC",
  softGreyBg: "#ECECEC",
  borderGrey: "#E5E7EB",
  headingDark: "#1E242B",
  bodyText: "#4B5563",
  mutedText: "#6B7280",
};

export const FoodBankPageWrapper = styled.div`
  width: 100%;
  padding-top: 5rem;
  background-color: #ffffff;
`;

export const Inner = styled.div`
  width: 100%;
  max-width: 75rem;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

export const Eyebrow = styled.span<{ $color?: string }>`
  display: block;
  font-family: "Bodoni Moda", "Bodoni MT", Georgia, serif;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${(props) => props.$color || FB_COLORS.violet};
  margin-bottom: 0.75rem;
`;

export const SectionHeading = styled.h2<{ $color?: string }>`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(1.75rem, 3vw, 2.375rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: ${(props) => props.$color || FB_COLORS.headingDark};
  padding: 0;
  margin: 0 0 1.25rem 0;
`;

export const TextLink = styled.a<{ $color?: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  color: ${(props) => props.$color || FB_COLORS.violet};
  text-decoration: underline;
  text-underline-offset: 0.25rem;
  cursor: pointer;

  &:hover {
    color: ${FB_COLORS.blue};
  }
`;

export const PhotoPlaceholder = styled.div<{ $minHeight?: string; $dark?: boolean }>`
  width: 100%;
  min-height: ${(props) => props.$minHeight || "18rem"};
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;

  ${(props) =>
    props.$dark
      ? css`
          background-color: ${FB_COLORS.violetLight};
          color: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.15);
        `
      : css`
          background-color: ${FB_COLORS.placeholderBg};
          color: #55595e;
        `}
`;

export const MediaFrame = styled.div<{ $height?: string; $aspectRatio?: string; $dark?: boolean }>`
  width: 100%;
  height: ${(props) => props.$height || "auto"};
  aspect-ratio: ${(props) => props.$aspectRatio || "auto"};
  border-radius: 0.75rem;
  overflow: hidden;
  background-color: ${(props) => (props.$dark ? FB_COLORS.violetLight : FB_COLORS.placeholderBg)};

  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const FigureCaption = styled.figcaption<{ $dark?: boolean }>`
  font-family: "Montserrat", sans-serif;
  font-size: 0.78125rem;
  line-height: 1.45;
  color: ${(props) => (props.$dark ? "rgba(255, 255, 255, 0.75)" : FB_COLORS.mutedText)};
  margin-top: 0.5rem;
`;
