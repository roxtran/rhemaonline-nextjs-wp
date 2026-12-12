import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { Eyebrow, FB_COLORS, FoodBankPageWrapper, Inner, PhotoPlaceholder, SectionHeading } from "components/foodbank/styles";

const WHY_NOW_STATS = [
  { value: "4.06M", label: "food bank visits in Toronto this year, 333% more than in 2019" },
  { value: "84%", label: "of visits are from returning clients, up from 47% two years ago" },
  { value: "$8.33", label: "per person per day left for everything after rent" },
];

const THREE_MARKETS = [
  {
    title: "Food Market",
    bg: "#EAF1F7",
    body: "Shoppers walk the aisles with a cart and a monthly points allowance, choosing what their family actually eats.",
  },
  {
    title: "Clothing Market",
    bg: "#EFEBF3",
    body: "New and gently used clothing for every season and age, arranged like a store, with fitting rooms.",
  },
  {
    title: "Pathways Hub",
    bg: "#EBEBEB",
    body: "Help with benefits, tax filing, jobs and newcomer settlement, a small community pharmacy, and a mobile van that brings it all to neighbours who can't come to us.",
  },
];

const COMPARISON_ROWS = [
  { metric: "Households each week", today: "About 154", hub: "1,200" },
  { metric: "Choice", today: "Pre-packed bags", hub: "Shoppers choose their own groceries and clothing" },
  { metric: "Clothing", today: "Seasonal programs", hub: "50,000 items a year" },
  { metric: "Volunteers", today: "765 hours a year", hub: "300 active volunteers" },
  { metric: "Next steps", today: "Groceries for the week", hub: "Benefits, jobs, settlement and pharmacy on site" },
];

const RECOGNITION_TIERS = [
  { amount: "$2.5M", detail: "Founding Partner · building naming, 10 years" },
  { amount: "$1M", detail: "Market Partner · Food or Clothing Market" },
  { amount: "$500K", detail: "Pathways Partner · Hub or Kitchen" },
  { amount: "$250K", detail: "Mobile Pathways Partner · the van" },
  { amount: "$100K", detail: "Aisle Sponsor · a named aisle" },
  { amount: "$25K", detail: "Shelf Builder · donor wall and tour" },
];

const MarketHubPage = () => {
  return (
    <>
      <Meta title="Community Market Hub | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Community Market Hub" />

        {/* Section 1: Dark Violet Hero */}
        <HeroSection>
          <Inner>
            <HeroGrid>
              <HeroLeft>
                <Eyebrow $color="rgba(233, 213, 255, 0.85)">THE RHEMA COMMUNITY MARKET HUB</Eyebrow>
                <HeroTitle>A table set for everyone.</HeroTitle>
                <HeroBody>
                  Food, clothing and a path forward, under one roof. A 20,000 sq ft community market in North York where
                  anyone facing hard times can shop with the same choice and dignity as any other shopper, free or
                  pay-what-you-can.
                </HeroBody>
                <CtaRow>
                  <PrimaryCta href="#invest">Invest in the Hub</PrimaryCta>
                  <SecondaryCta
                    type="button"
                    onClick={() => {
                      window.alert("Community Market Hub proposal PDF will be linked here once published.");
                    }}
                  >
                    Download the proposal [PDF]
                  </SecondaryCta>
                </CtaRow>
              </HeroLeft>

              <PhotoPlaceholder $dark $minHeight="22rem">
                Concept rendering or floor plan from the pitch deck
              </PhotoPlaceholder>
            </HeroGrid>
          </Inner>
        </HeroSection>

        {/* Section 2: Why now */}
        <GreySection>
          <Inner>
            <SectionHeading>Why now: hunger in Toronto is no longer an emergency that passes.</SectionHeading>
            <WhyGrid>
              {WHY_NOW_STATS.map((stat) => (
                <WhyCard key={stat.value}>
                  <div className="val">{stat.value}</div>
                  <div className="lbl">{stat.label}</div>
                </WhyCard>
              ))}
            </WhyGrid>
            <SourceCaption>
              Source: Daily Bread Food Bank and North York Harvest, Who&apos;s Hungry Report 2026.
            </SourceCaption>
          </Inner>
        </GreySection>

        {/* Section 3: Three markets under one roof */}
        <WhiteSection>
          <Inner>
            <SectionHeading>Three markets under one roof</SectionHeading>
            <MarketsGrid>
              {THREE_MARKETS.map((m) => (
                <MarketCard key={m.title} $bg={m.bg}>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </MarketCard>
              ))}
            </MarketsGrid>
          </Inner>
        </WhiteSection>

        {/* Section 4: Comparison Table */}
        <WhiteSection $borderTop>
          <Inner>
            <SectionHeading>From food bank to community market</SectionHeading>
            <TableCard>
              <ComparisonTable>
                <thead>
                  <tr>
                    <th scope="col" />
                    <th scope="col">Rhema Food Bank today</th>
                    <th scope="col" className="highlight-col">
                      Community Market Hub, Year 3
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric}>
                      <th scope="row">{row.metric}</th>
                      <td>{row.today}</td>
                      <td className="highlight-col">{row.hub}</td>
                    </tr>
                  ))}
                </tbody>
              </ComparisonTable>
            </TableCard>
          </Inner>
        </WhiteSection>

        {/* Section 5: The Investment & Founding Recognition */}
        <InvestmentSection id="invest">
          <Inner>
            <InvestGrid>
              <InvestLeft>
                <Eyebrow $color="rgba(255, 255, 255, 0.8)">THE INVESTMENT</Eyebrow>
                <SectionHeading $color="#ffffff">$12.5 million over three years.</SectionHeading>
                <p>
                  $11.0M to acquire, fit out and equip a permanent home with two refrigerated trucks, and $1.5M for a
                  seven-person core team and operations through the first two years.
                </p>
                <p>
                  Target mix: government 40%, corporate and foundation partners 35%, individuals and faith communities
                  25%.
                </p>
                <p>
                  Target opening: <strong>fall 2028</strong>, once $3M in leadership pledges, a site and an occupancy
                  permit are secured.
                </p>
              </InvestLeft>

              <InvestRight>
                <h3>Founding recognition</h3>
                <RecognitionGrid>
                  {RECOGNITION_TIERS.map((tier) => (
                    <RecognitionCard key={tier.amount}>
                      <div className="amt">{tier.amount}</div>
                      <div className="det">{tier.detail}</div>
                    </RecognitionCard>
                  ))}
                </RecognitionGrid>

                <Link href={`${paths.rhemaFoodBankPartner}#contact`} passHref legacyBehavior>
                  <BookBtn>Book a leadership conversation</BookBtn>
                </Link>
                <Link href={paths.rhemaFoodBankDonate} passHref legacyBehavior>
                  <NeighbourLink>Or join as a Neighbour from $1,000, or monthly &rarr;</NeighbourLink>
                </Link>
              </InvestRight>
            </InvestGrid>
          </Inner>
        </InvestmentSection>
      </FoodBankPageWrapper>
    </>
  );
};

const HeroSection = styled.section`
  background-color: ${FB_COLORS.violet};
  color: #ffffff;
  padding: 4.5rem 0;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 3rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

const HeroLeft = styled.div``;

const HeroTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.25rem, 4.2vw, 3.25rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #ffffff;
  padding: 0;
  margin: 0 0 1.25rem 0;
`;

const HeroBody = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.03125rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.88);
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
  padding: 0.85rem 1.6rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

const SecondaryCta = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.6);
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.85rem 1.5rem;
  border-radius: 0.375rem;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
  }
`;

const GreySection = styled.section`
  background-color: ${FB_COLORS.softGreyBg};
  padding: 4.5rem 0;
`;

const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0 1.25rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const WhyCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem;
  font-family: "Montserrat", sans-serif;

  .val {
    font-size: clamp(2rem, 3vw, 2.625rem);
    font-weight: 900;
    color: ${FB_COLORS.violet};
    margin-bottom: 0.4rem;
  }

  .lbl {
    font-size: 0.9375rem;
    line-height: 1.55;
    color: ${FB_COLORS.bodyText};
  }
`;

const SourceCaption = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  color: ${FB_COLORS.mutedText};
  margin: 0;
`;

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
`;

const MarketsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const MarketCard = styled.div<{ $bg: string }>`
  background-color: ${(props) => props.$bg};
  border-radius: 0.875rem;
  padding: 2rem 1.75rem;
  font-family: "Montserrat", sans-serif;

  h3 {
    font-size: 1.25rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.75rem 0;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const TableCard = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.875rem;
  overflow-x: auto;
  margin-top: 1.5rem;
`;

const ComparisonTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: "Montserrat", sans-serif;
  text-align: left;

  th,
  td {
    padding: 1.125rem 1.5rem;
    border-bottom: 1px solid ${FB_COLORS.borderGrey};
    font-size: 0.9375rem;
    color: ${FB_COLORS.bodyText};
  }

  thead th {
    background-color: #f8fafc;
    font-weight: 700;
    color: ${FB_COLORS.headingDark};
  }

  tbody th {
    font-weight: 700;
    color: ${FB_COLORS.headingDark};
  }

  tbody tr:last-child th,
  tbody tr:last-child td {
    border-bottom: none;
  }

  .highlight-col {
    font-weight: 800;
    color: ${FB_COLORS.blue};
  }
`;

const InvestmentSection = styled.section`
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  padding: 5rem 0;
`;

const InvestGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 3.25rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const InvestLeft = styled.div`
  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.96875rem;
    line-height: 1.68;
    color: rgba(255, 255, 255, 0.9);
    margin: 0 0 1.15rem 0;
  }
`;

const InvestRight = styled.div`
  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffffff;
    padding: 0;
    margin: 0 0 1.25rem 0;
  }
`;

const RecognitionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;
  margin-bottom: 1.5rem;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const RecognitionCard = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 0.5rem;
  padding: 1.125rem;
  font-family: "Montserrat", sans-serif;

  .amt {
    font-size: 1.375rem;
    font-weight: 900;
    color: #ffffff;
    margin-bottom: 0.25rem;
  }

  .det {
    font-size: 0.8125rem;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.85);
  }
`;

const BookBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: ${FB_COLORS.violet};
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  padding: 0.9rem 1.65rem;
  border-radius: 0.375rem;
  text-decoration: none;
  margin-bottom: 1rem;

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

const NeighbourLink = styled.a`
  display: block;
  font-family: "Montserrat", sans-serif;
  font-size: 0.90625rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 0.25rem;

  &:hover {
    color: rgba(255, 255, 255, 0.85);
  }
`;

export default MarketHubPage;
