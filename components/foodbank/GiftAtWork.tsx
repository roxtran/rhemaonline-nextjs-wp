import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { Eyebrow, FB_COLORS, Inner, SectionHeading } from "./styles";

const TIERS = [
  {
    amount: "$50",
    description: "[What $50 provides, e.g. a week of groceries for one family: confirm with food bank team]",
    highlighted: false,
  },
  {
    amount: "$100",
    description: "[What $100 provides, e.g. holiday grocery bags for X families]",
    highlighted: false,
  },
  {
    amount: "$500",
    description: "[What $500 provides, e.g. a full distribution day for 154 families]",
    highlighted: true,
  },
];

const GiftAtWork = () => {
  return (
    <GiftSection id="gift-at-work">
      <Inner>
        <HeaderRow>
          <HeaderLeft>
            <Eyebrow $color="rgba(255, 255, 255, 0.8)">YOUR GIFT AT WORK</Eyebrow>
            <SectionHeading $color="#ffffff">
              See exactly what your gift puts on a family&apos;s table.
            </SectionHeading>
          </HeaderLeft>
          <Link href={paths.rhemaFoodBankDonate} passHref legacyBehavior>
            <GiveNowBtn>Give now</GiveNowBtn>
          </Link>
        </HeaderRow>

        <TiersGrid>
          {TIERS.map((tier) => (
            <TierCard key={tier.amount} $highlighted={tier.highlighted}>
              <TierAmount $highlighted={tier.highlighted}>{tier.amount}</TierAmount>
              <TierDesc $highlighted={tier.highlighted}>{tier.description}</TierDesc>
            </TierCard>
          ))}
        </TiersGrid>
      </Inner>
    </GiftSection>
  );
};

const GiftSection = styled.section`
  width: 100%;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  padding: 5rem 0;
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
`;

const HeaderLeft = styled.div`
  max-width: 36rem;

  h2 {
    margin-bottom: 0;
  }
`;

const GiveNowBtn = styled.a`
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
  white-space: nowrap;

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

const TiersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const TierCard = styled.div<{ $highlighted: boolean }>`
  background-color: ${(props) => (props.$highlighted ? "#ffffff" : "transparent")};
  border: 1px solid ${(props) => (props.$highlighted ? "#ffffff" : "rgba(255, 255, 255, 0.35)")};
  border-radius: 0.75rem;
  padding: 2rem 1.75rem;
`;

const TierAmount = styled.div<{ $highlighted: boolean }>`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2rem, 3vw, 2.625rem);
  font-weight: 900;
  line-height: 1.1;
  color: ${(props) => (props.$highlighted ? FB_COLORS.blue : "#ffffff")};
  margin-bottom: 0.875rem;
`;

const TierDesc = styled.p<{ $highlighted: boolean }>`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${(props) => (props.$highlighted ? FB_COLORS.bodyText : "rgba(255, 255, 255, 0.9)")};
  margin: 0;
`;

export default GiftAtWork;
