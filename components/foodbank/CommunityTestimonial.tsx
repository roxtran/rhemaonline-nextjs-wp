import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_COLORS, Inner, TextLink } from "./styles";

const CommunityTestimonial = () => {
  return (
    <TestimonialSection id="testimonial">
      <Inner>
        <TestimonialInner>
          <QuoteMark aria-hidden="true">&ldquo;</QuoteMark>
          <QuoteText>
            Rhema Food Bank is not just providing groceries; they are providing a lifeline to families.
          </QuoteText>

          <Attribution>
            <AvatarPlaceholder>Photo</AvatarPlaceholder>
            <AttributionMeta>
              <strong>Henry</strong>
              <span>, father of three</span>
              <SubNote>Visiting the food bank for over two years &middot; 1:14 &middot; Captions and transcript [to add]</SubNote>
            </AttributionMeta>
          </Attribution>

          <Link href={`${paths.rhemaFoodBankStory}#stories`} passHref legacyBehavior>
            <TextLink>More stories from our community &rarr;</TextLink>
          </Link>
        </TestimonialInner>
      </Inner>
    </TestimonialSection>
  );
};

const TestimonialSection = styled.section`
  width: 100%;
  background-color: #ffffff;
  padding: 5.5rem 0;
  text-align: center;
`;

const TestimonialInner = styled.div`
  max-width: 48rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const QuoteMark = styled.div`
  font-family: "Bodoni Moda", Georgia, serif;
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 0.7;
  color: ${FB_COLORS.violet};
  margin-bottom: 1.25rem;
`;

const QuoteText = styled.blockquote`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(1.375rem, 2.5vw, 1.875rem);
  font-weight: 800;
  line-height: 1.3;
  color: ${FB_COLORS.headingDark};
  margin: 0 0 2rem 0;
`;

const Attribution = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  text-align: left;
`;

const AvatarPlaceholder = styled.div`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background-color: ${FB_COLORS.placeholderBg};
  color: #55595e;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Montserrat", sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
`;

const AttributionMeta = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  color: ${FB_COLORS.headingDark};

  strong {
    font-weight: 800;
  }

  span {
    color: ${FB_COLORS.bodyText};
  }
`;

const SubNote = styled.div`
  font-size: 0.8125rem;
  color: ${FB_COLORS.mutedText};
  margin-top: 0.2rem;
`;

export default CommunityTestimonial;
