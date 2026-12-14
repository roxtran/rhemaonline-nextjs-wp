import Link from "next/link";
import styled, { css } from "styled-components";
import paths from "paths";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { Eyebrow, FB_COLORS, FoodBankPageWrapper, Inner, SectionHeading } from "components/foodbank/styles";

const IMPACT_CARDS = [
  { value: "154", label: "family visits every week", sub: "about 7 in 2012", variant: "blue" as const },
  { value: "2,000+", label: "family visits a quarter", sub: "about 90 in 2012", variant: "white" as const },
  { value: "765", label: "volunteer hours a year", sub: "up from about 672", variant: "white" as const },
  {
    value: "[x]",
    label: "individuals served in 2026",
    sub: "to collect: people per household",
    variant: "dashed" as const,
  },
  {
    value: "243,177",
    label: "lbs of food distributed in 2026",
    sub: "approximate, from Second Harvest receipts",
    variant: "white" as const,
  },
  {
    value: "~300",
    label: "Christmas grocery bags in 2026",
    sub: "about $300 each to fill",
    variant: "white" as const,
  },
];

const CHART_BARS = [
  { year: "2012", label: "Congregation only", height: 14, status: "solid-blue" as const, value: "7" },
  { year: "2015", label: "Opened to all", height: 22, status: "solid-blue" as const, value: "11" },
  { year: "2019", label: "Before COVID", height: 42, status: "dashed" as const, value: "[?]" },
  { year: "2021", label: "During COVID", height: 62, status: "dashed" as const, value: "[?]" },
  { year: "2024", label: "", height: 78, status: "dashed" as const, value: "[?]" },
  { year: "2026", label: "Today", height: 100, status: "violet" as const, value: "154" },
];

const HOUSEHOLD_PROFILES = [
  { value: "50%", label: "households with children" },
  { value: "35%", label: "seniors" },
  { value: "15%", label: "newcomers to Canada" },
];

const ImpactPage = () => {
  return (
    <>
      <Meta title="Our Impact | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Our Impact" />

        {/* Section 1: Intro + 6-Card Stats Grid */}
        <TopSection>
          <Inner>
            <IntroBlock>
              <Eyebrow>OUR IMPACT</Eyebrow>
              <PageTitle>A twentyfold increase since 2012.</PageTitle>
              <LeadText>
                We count every visit so donors, partners and funders can see exactly what their support makes possible.
                Figures below are from our 2026 records. Space and storage, not willingness, now limit how many more
                families we can serve.
              </LeadText>
            </IntroBlock>

            <StatsGrid>
              {IMPACT_CARDS.map((card) => (
                <StatCard key={card.label} $variant={card.variant}>
                  <div className="val">{card.value}</div>
                  <div className="lbl">{card.label}</div>
                  <div className="sub">{card.sub}</div>
                </StatCard>
              ))}
            </StatsGrid>
          </Inner>
        </TopSection>

        {/* Section 2: Families served each week Bar Chart */}
        <WhiteSection>
          <Inner>
            <SectionHeading>Families served each week</SectionHeading>
            <SubCopy>Dashed bars are years still to be filled in from food bank records.</SubCopy>

            <ChartWrapper>
              <BarsRow>
                {CHART_BARS.map((bar) => (
                  <BarCol key={bar.year}>
                    <BarValue $violet={bar.status === "violet"}>{bar.value}</BarValue>
                    <BarTrack>
                      <BarFill $height={bar.height} $status={bar.status} />
                    </BarTrack>
                    <BarYear>{bar.year}</BarYear>
                    <BarCaption>{bar.label}</BarCaption>
                  </BarCol>
                ))}
              </BarsRow>
            </ChartWrapper>
          </Inner>
        </WhiteSection>

        {/* Section 3: Who walks through our doors */}
        <WhiteSection $borderTop>
          <Inner>
            <SectionHeading>Who walks through our doors</SectionHeading>
            <SubCopy>Household profile, to be filled from intake records. Collected anonymously.</SubCopy>

            <ProfileGrid>
              {HOUSEHOLD_PROFILES.map((item) => (
                <ProfileCard key={item.label}>
                  <div className="pct">{item.value}</div>
                  <div className="lbl">{item.label}</div>
                </ProfileCard>
              ))}
            </ProfileGrid>
          </Inner>
        </WhiteSection>

        {/* Section 4: The Bigger Picture + Funders Card */}
        <BiggerPictureSection>
          <Inner>
            <BiggerGrid>
              <BiggerLeft>
                <Eyebrow $color="rgba(233, 213, 255, 0.85)">THE BIGGER PICTURE</Eyebrow>
                <SectionHeading $color="#ffffff">
                  Toronto&apos;s food banks recorded 4.06 million visits last year. 84% were from people coming back.
                </SectionHeading>
                <SourceNote>
                  Two in three parents who use food banks have gone without food so their children could eat. Hunger in
                  our city is no longer a short crisis. Source: Daily Bread Food Bank and North York Harvest, Who&apos;s
                  Hungry Report 2026.
                </SourceNote>
              </BiggerLeft>

              <FunderCard>
                <h3>For funders and partners</h3>
                <p>Download our annual impact report with audited figures, outcomes and stories.</p>
                <ReportBtn
                  type="button"
                  onClick={() => {
                    window.alert("2026 Impact Report PDF will be linked here once published.");
                  }}
                >
                  Download 2026 impact report [PDF]
                </ReportBtn>
                <Link href={paths.rhemaFoodBankPartner} passHref legacyBehavior>
                  <PartnerLink>Talk to us about partnership &rarr;</PartnerLink>
                </Link>
              </FunderCard>
            </BiggerGrid>
          </Inner>
        </BiggerPictureSection>
      </FoodBankPageWrapper>
    </>
  );
};

const TopSection = styled.section`
  background-color: #f7f8fa;
  padding: 4.5rem 0;
`;

const IntroBlock = styled.div`
  max-width: 44rem;
  margin-bottom: 2.75rem;
`;

const PageTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.125rem, 4vw, 3.125rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${FB_COLORS.headingDark};
  padding: 0;
  margin: 0 0 1rem 0;
`;

const LeadText = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.03125rem;
  line-height: 1.65;
  color: ${FB_COLORS.bodyText};
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div<{ $variant: "blue" | "white" | "dashed" }>`
  border-radius: 0.75rem;
  padding: 1.75rem 1.5rem;
  font-family: "Montserrat", sans-serif;

  ${(props) =>
    props.$variant === "blue" &&
    css`
      background-color: ${FB_COLORS.blue};
      color: #ffffff;

      .val {
        color: #ffffff;
      }
      .lbl {
        color: #ffffff;
      }
      .sub {
        color: rgba(255, 255, 255, 0.8);
      }
    `}

  ${(props) =>
    props.$variant === "white" &&
    css`
      background-color: #ffffff;
      border: 1px solid ${FB_COLORS.borderGrey};

      .val {
        color: ${FB_COLORS.blue};
      }
      .lbl {
        color: ${FB_COLORS.headingDark};
      }
      .sub {
        color: ${FB_COLORS.mutedText};
      }
    `}

  ${(props) =>
    props.$variant === "dashed" &&
    css`
      background-color: #ffffff;
      border: 1.5px dashed #cbd5e1;

      .val {
        color: #64748b;
      }
      .lbl {
        color: ${FB_COLORS.headingDark};
      }
      .sub {
        color: ${FB_COLORS.mutedText};
      }
    `}

  .val {
    font-size: clamp(2rem, 3vw, 2.5rem);
    font-weight: 900;
    line-height: 1.1;
    margin-bottom: 0.45rem;
  }

  .lbl {
    font-size: 0.9375rem;
    font-weight: 700;
    margin-bottom: 0.2rem;
  }

  .sub {
    font-size: 0.8125rem;
  }
`;

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
`;

const SubCopy = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  color: ${FB_COLORS.mutedText};
  margin: 0 0 2rem 0;
`;

const ChartWrapper = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.875rem;
  padding: 2.25rem 2rem;
  background-color: #ffffff;
`;

const BarsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.25rem;
  align-items: end;

  @media (max-width: 640px) {
    gap: 0.5rem;
  }
`;

const BarCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const BarValue = styled.div<{ $violet: boolean }>`
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 800;
  color: ${(props) => (props.$violet ? FB_COLORS.violet : FB_COLORS.mutedText)};
  margin-bottom: 0.5rem;
`;

const BarTrack = styled.div`
  width: 100%;
  max-width: 4.5rem;
  height: 12rem;
  display: flex;
  align-items: flex-end;
`;

const BarFill = styled.div<{ $height: number; $status: "solid-blue" | "dashed" | "violet" }>`
  width: 100%;
  height: ${(props) => props.$height}%;
  border-radius: 0.375rem 0.375rem 0 0;

  ${(props) =>
    props.$status === "solid-blue" &&
    css`
      background-color: ${FB_COLORS.blue};
    `}

  ${(props) =>
    props.$status === "violet" &&
    css`
      background-color: ${FB_COLORS.violet};
    `}

  ${(props) =>
    props.$status === "dashed" &&
    css`
      background-color: #f8fafc;
      border: 1.5px dashed #94a3b8;
    `}
`;

const BarYear = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 800;
  color: ${FB_COLORS.headingDark};
  margin-top: 0.75rem;
`;

const BarCaption = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.75rem;
  color: ${FB_COLORS.mutedText};
  min-height: 1.125rem;
`;

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled.div`
  background-color: #ffffff;
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  padding: 2rem 1.5rem;
  font-family: "Montserrat", sans-serif;

  .pct {
    font-size: 2.25rem;
    font-weight: 900;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.4rem;
  }

  .lbl {
    font-size: 0.9375rem;
    font-weight: 600;
    color: ${FB_COLORS.headingDark};
  }
`;

const BiggerPictureSection = styled.section`
  background-color: ${FB_COLORS.violet};
  color: #ffffff;
  padding: 5rem 0;
`;

const BiggerGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 3rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const BiggerLeft = styled.div``;

const SourceNote = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.82);
  margin: 0;
`;

const FunderCard = styled.div`
  background-color: ${FB_COLORS.violetLight};
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 0.875rem;
  padding: 2rem;

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffffff;
    padding: 0;
    margin: 0 0 0.75rem 0;
  }

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.86);
    margin: 0 0 1.5rem 0;
  }
`;

const ReportBtn = styled.button`
  width: 100%;
  background-color: #ffffff;
  color: ${FB_COLORS.violet};
  border: none;
  border-radius: 0.375rem;
  padding: 0.875rem 1.25rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.90625rem;
  font-weight: 800;
  cursor: pointer;
  margin-bottom: 1rem;

  &:hover {
    background-color: #f3f6fa;
  }
`;

const PartnerLink = styled.a`
  display: inline-block;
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

export default ImpactPage;
