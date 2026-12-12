import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_COLORS, Inner, TextLink } from "./styles";

const STATS = [
  {
    value: "154",
    label: "families served every week",
    sub: "up from about 7 in 2012",
  },
  {
    value: "2,000+",
    label: "family visits every quarter",
    sub: "more than twenty times our first year",
  },
  {
    value: "14",
    label: "years of weekly service",
    sub: "open to the whole community since 2015",
  },
  {
    value: "765",
    label: "volunteer hours a year",
    sub: "sorting, packing, driving and welcoming",
  },
];

const ImpactStats = () => {
  return (
    <StatsSection id="impact">
      <Inner>
        <StatsGrid>
          {STATS.map((stat) => (
            <StatItem key={stat.label}>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
              <StatSub>{stat.sub}</StatSub>
            </StatItem>
          ))}
        </StatsGrid>
        <LinkWrapper>
          <Link href={paths.rhemaFoodBankImpact} passHref legacyBehavior>
            <TextLink>See the full impact report &rarr;</TextLink>
          </Link>
        </LinkWrapper>
      </Inner>
    </StatsSection>
  );
};

const StatsSection = styled.section`
  width: 100%;
  background-color: #ffffff;
  padding: 3.75rem 0 3.25rem;
  border-bottom: 1px solid ${FB_COLORS.borderGrey};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatValue = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.25rem, 3.5vw, 3rem);
  font-weight: 900;
  line-height: 1.05;
  color: ${FB_COLORS.blue};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.35;
  color: ${FB_COLORS.headingDark};
  margin-bottom: 0.25rem;
`;

const StatSub = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  font-weight: 400;
  line-height: 1.45;
  color: ${FB_COLORS.mutedText};
`;

const LinkWrapper = styled.div`
  margin-top: 2.25rem;
`;

export default ImpactStats;
