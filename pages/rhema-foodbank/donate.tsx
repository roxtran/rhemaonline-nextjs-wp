import { useState } from "react";
import styled, { css } from "styled-components";
import paths from "paths";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { FB_MEDIA } from "components/foodbank/media";
import {
  Eyebrow,
  FB_COLORS,
  FoodBankPageWrapper,
  Inner,
  MediaFrame,
  SectionHeading,
  TextLink,
} from "components/foodbank/styles";

const AMOUNTS = [25, 50, 100, 500] as const;

const IMPACT_COPY: Record<number, string> = {
  25: "A quarter of a week of groceries for one family.",
  50: "Half a week of groceries for one family.",
  100: "A full week of groceries for one family.",
  500: "A week of groceries for five families.",
};

const MORE_WAYS = [
  {
    id: "food",
    title: "Donate food",
    body: "Drop off non-perishable food at Rhema Christian Ministries, 300 Steeprock Drive, or on Mondays at our food bank at the Jamaican Canadian Association (JCA), 995 Arrow Rd, between 10 am and 12 pm.",
  },
  {
    id: "clothing",
    title: "Donate clothing",
    body: "Most needed right now: winter clothing. Clean, gently used coats and children's clothing are always welcome at Rhema Christian Ministries or the JCA.",
  },
  {
    id: "drive",
    title: "Run a food drive",
    body: "Rally your workplace, school or church. We will send a toolkit and pick up what you collect.",
    linkLabel: "Start a drive →",
    href: paths.formLinks.contactUs,
  },
  {
    id: "legacy",
    title: "Gifts that last",
    body: "Gifts of securities, employer matching and legacy gifts. Contact [name, email].",
  },
];

const DonatePage = () => {
  const [frequency, setFrequency] = useState<"once" | "monthly">("monthly");
  const [amount, setAmount] = useState<number>(100);

  return (
    <>
      <Meta title="Donate | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Donate" />

        {/* Section 1: Hero + Interactive Gift Widget */}
        <TopSection>
          <Inner>
            <DonateGrid>
              <LeftCol>
                <Eyebrow>DONATE</Eyebrow>
                <PageTitle>Fill a family&apos;s fridge this week.</PageTitle>
                <LeadText>
                  Every week, 154 families count on us. Your gift buys fresh food our partners can&apos;t supply, keeps
                  the lights on and helps us make room for the families still to come.
                </LeadText>
                <MediaFrame $height="16rem">
                  <img
                    src={FB_MEDIA.donateHero}
                    alt="A young volunteer in a Rhema shirt carrying a package of food"
                  />
                </MediaFrame>
                <FinePrint>
                  Rhema Christian Ministries Canada Inc. is a registered charity. Tax receipts are issued for eligible
                  gifts [confirm minimum]. [Charitable registration no.]
                </FinePrint>
              </LeftCol>

              <WidgetCard>
                <h2>Choose your gift</h2>

                <FreqToggle role="group" aria-label="Donation frequency">
                  <FreqBtn type="button" $active={frequency === "once"} onClick={() => setFrequency("once")}>
                    One time
                  </FreqBtn>
                  <FreqBtn type="button" $active={frequency === "monthly"} onClick={() => setFrequency("monthly")}>
                    Monthly
                  </FreqBtn>
                </FreqToggle>

                <AmountGrid>
                  {AMOUNTS.map((val) => (
                    <AmountBtn key={val} type="button" $active={amount === val} onClick={() => setAmount(val)}>
                      ${val}
                    </AmountBtn>
                  ))}
                </AmountGrid>

                <ImpactBox>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <span>
                    {IMPACT_COPY[amount]} {frequency === "monthly" ? "Every month." : "One time."}
                  </span>
                </ImpactBox>

                <SubmitCta href={paths.givingLinks.titheLy} target="_blank" rel="noopener noreferrer">
                  Give ${amount} {frequency === "monthly" ? "monthly" : "today"}
                </SubmitCta>

                <HelperNote>
                  Secure checkout through [CanadaHelps or Rhema&apos;s giving platform]. Gifts go to the Food Bank
                  fund.
                </HelperNote>
              </WidgetCard>
            </DonateGrid>
          </Inner>
        </TopSection>

        {/* Section 2: More ways to give */}
        <WhiteSection>
          <Inner>
            <SectionHeading>More ways to give</SectionHeading>
            <WaysGrid>
              {MORE_WAYS.map((way) => (
                <WayCard key={way.id} id={way.id === "food" ? "food" : undefined}>
                  <h3>{way.title}</h3>
                  <p>{way.body}</p>
                  {way.linkLabel && way.href && (
                    <TextLink href={way.href} target="_blank" rel="noopener noreferrer">
                      {way.linkLabel}
                    </TextLink>
                  )}
                </WayCard>
              ))}
            </WaysGrid>
          </Inner>
        </WhiteSection>

        {/* Section 3: Where your dollar goes */}
        <WhiteSection $borderTop>
          <Inner>
            <AllocationBlock>
              <SectionHeading>Where your dollar goes</SectionHeading>
              <AllocationCopy>
                [Share of each dollar spent on food and programs vs. operations, from the latest financial statements.]
              </AllocationCopy>
              <ProgressTrack>
                <ProgressFill />
              </ProgressTrack>
              <ProgressCaption>[X]% programs &middot; [X]% operations</ProgressCaption>
            </AllocationBlock>
          </Inner>
        </WhiteSection>
      </FoodBankPageWrapper>
    </>
  );
};

const TopSection = styled.section`
  background-color: #f7f8fa;
  padding: 4.5rem 0;
`;

const DonateGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 3.25rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

const LeftCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const PageTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.125rem, 4vw, 3.125rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${FB_COLORS.headingDark};
  padding: 0;
  margin: 0;
`;

const LeadText = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.03125rem;
  line-height: 1.65;
  color: ${FB_COLORS.bodyText};
  margin: 0;
`;

const FinePrint = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: ${FB_COLORS.mutedText};
  margin: 0;
`;

const WidgetCard = styled.div`
  background-color: #ffffff;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(11, 37, 69, 0.08);
  border: 1px solid ${FB_COLORS.borderGrey};

  h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.375rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 1.25rem 0;
  }
`;

const FreqToggle = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  background-color: ${FB_COLORS.softGreyBg};
  border-radius: 0.5rem;
  padding: 0.25rem;
  margin-bottom: 1.25rem;
`;

const FreqBtn = styled.button<{ $active: boolean }>`
  border: none;
  border-radius: 0.375rem;
  padding: 0.65rem 1rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.90625rem;
  font-weight: 700;
  cursor: pointer;

  ${(props) =>
    props.$active
      ? css`
          background-color: ${FB_COLORS.blue};
          color: #ffffff;
        `
      : css`
          background-color: transparent;
          color: ${FB_COLORS.bodyText};
        `}
`;

const AmountGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

const AmountBtn = styled.button<{ $active: boolean }>`
  border-radius: 0.5rem;
  padding: 0.95rem 1rem;
  font-family: "Montserrat", sans-serif;
  font-size: 1.125rem;
  font-weight: 800;
  cursor: pointer;

  ${(props) =>
    props.$active
      ? css`
          background-color: ${FB_COLORS.blue};
          color: #ffffff;
          border: 1px solid ${FB_COLORS.blue};
        `
      : css`
          background-color: #ffffff;
          color: ${FB_COLORS.headingDark};
          border: 1px solid #d1d5db;

          &:hover {
            border-color: ${FB_COLORS.blue};
          }
        `}
`;

const ImpactBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background-color: #eff6ff;
  color: ${FB_COLORS.blue};
  border-radius: 0.5rem;
  padding: 0.95rem 1rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 1.25rem;

  svg {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
`;

const SubmitCta = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 1rem;
  font-weight: 800;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  margin-bottom: 0.875rem;

  &:hover {
    background-color: ${FB_COLORS.blueDark};
    color: #ffffff;
  }
`;

const HelperNote = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.78125rem;
  line-height: 1.5;
  color: ${FB_COLORS.mutedText};
  text-align: center;
  margin: 0;
`;

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
`;

const WaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const WayCard = styled.div`
  background-color: #f4f5f7;
  border-radius: 0.75rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.0625rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.65rem 0;
  }

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.875rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1rem 0;
    flex: 1;
  }
`;

const AllocationBlock = styled.div`
  max-width: 44rem;
`;

const AllocationCopy = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${FB_COLORS.bodyText};
  margin: 0 0 1.25rem 0;
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 0.875rem;
  background-color: ${FB_COLORS.softGreyBg};
  border-radius: 9999px;
  overflow: hidden;
  margin-bottom: 0.625rem;
`;

const ProgressFill = styled.div`
  width: 82%;
  height: 100%;
  background-color: ${FB_COLORS.blue};
  border-radius: 9999px;
`;

const ProgressCaption = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.84375rem;
  font-weight: 700;
  color: ${FB_COLORS.mutedText};
`;

export default DonatePage;
