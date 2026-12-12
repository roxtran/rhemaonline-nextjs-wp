import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { Eyebrow, FB_COLORS, Inner } from "./styles";

const FoodBankHero = () => {
  return (
    <HeroSection>
      <PhotoSlotCaption aria-hidden="true">
        Hero photo: volunteers greeting a family on distribution day (wide, warm, faces with consent)
      </PhotoSlotCaption>
      <Inner>
        <HeroContent>
          <Eyebrow $color="rgba(219, 234, 254, 0.85)">SERVING NORTH YORK SINCE 2012</Eyebrow>
          <HeroTitle>No family in our community should go hungry.</HeroTitle>
          <HeroBody>
            Every week, 154 families walk into the Rhema Food Bank and leave with groceries, warmth and someone who knows
            their name. Your support keeps the shelves full.
          </HeroBody>
          <CtaRow>
            <Link href={paths.rhemaFoodBankDonate} passHref legacyBehavior>
              <PrimaryCta>Donate today</PrimaryCta>
            </Link>
            <Link href={paths.rhemaFoodBankGetHelp} passHref legacyBehavior>
              <SecondaryCta>I need food support</SecondaryCta>
            </Link>
          </CtaRow>
        </HeroContent>
      </Inner>
    </HeroSection>
  );
};

const HeroSection = styled.section`
  position: relative;
  width: 100%;
  background: linear-gradient(105deg, ${FB_COLORS.heroStart} 0%, ${FB_COLORS.heroMid} 45%, #2e6699 80%, ${FB_COLORS.heroEnd} 100%);
  color: #ffffff;
  padding: clamp(4.5rem, 8vw, 6.75rem) 0;
  overflow: hidden;
`;

const PhotoSlotCaption = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 2rem 3rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.28);
  text-align: right;
  pointer-events: none;

  @media (max-width: 960px) {
    display: none;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 39rem;
`;

const HeroTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.25rem, 4.5vw, 3.5rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #ffffff;
  padding: 0;
  margin: 0 0 1.25rem 0;
`;

const HeroBody = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.0625rem;
  font-weight: 400;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 2rem 0;
`;

const CtaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PrimaryCta = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: ${FB_COLORS.violet};
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  padding: 0.85rem 1.75rem;
  border-radius: 0.375rem;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

const SecondaryCta = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.65);
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.85rem 1.75rem;
  border-radius: 0.375rem;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }
`;

export default FoodBankHero;
