import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_MEDIA } from "./media";
import { Eyebrow, FB_COLORS, Inner } from "./styles";

const FoodBankHero = () => {
  return (
    <HeroSection>
      <HeroBgImage
        src={FB_MEDIA.hero}
        alt="Rhema Food Bank volunteers in branded sweatshirts with holiday mascots outside Rhema's former Carl Hall building, December 2021"
      />
      <HeroScrim aria-hidden="true" />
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

const HeroBgImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  z-index: 0;
`;

const HeroScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    95deg,
    rgba(11, 37, 69, 0.92) 0%,
    rgba(16, 50, 90, 0.78) 48%,
    rgba(16, 50, 90, 0.35) 100%
  );
  z-index: 1;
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
