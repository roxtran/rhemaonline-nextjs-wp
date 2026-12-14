import { useState } from "react";
import styled from "styled-components";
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

const FIRST_VISIT_STEPS = [
  {
    step: 1,
    title: "Say hello at the welcome table",
    description:
      "A volunteer will take a few details so we can plan enough food for your household. Please bring ID.",
  },
  {
    step: 2,
    title: "Receive your groceries",
    description: "Fresh and shelf-stable food, sized to your family. Bring your own bags if you can.",
  },
  {
    step: 3,
    title: "Ask about other support",
    description: "Clothing, holiday grocery bags and prayer are available. Just ask a volunteer.",
  },
];

const FAQS = [
  {
    q: "Do I have to attend Rhema or be Christian?",
    a: "No. The Rhema Food Bank is open to everyone in our community regardless of faith, background, or church affiliation.",
  },
  {
    q: "What should I bring?",
    a: "Please bring reusable grocery bags if you have them. Check with our welcome team on your first visit regarding any household details needed.",
  },
  {
    q: "How often can I come?",
    a: "You can visit us weekly on Mondays from 10:00 am to 12:00 pm (closed on statutory holidays).",
  },
  {
    q: "Do you serve my area?",
    a: "We primarily serve families and individuals in North York and surrounding Toronto neighbourhoods. If you need food support, please visit or call us.",
  },
  {
    q: "What if you run out of food?",
    a: "We distribute first come, first served. If we run low on a particular week, our team will let you know and help connect you with nearby food support.",
  },
  {
    q: "I can't come in person. Is there other help?",
    a: "Please call us at (416) 496-1794 or email info@rhemaonline.ca so our team can discuss options or connect you with nearby support.",
  },
];

const GetHelpPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Meta title="Get Help | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Get Help" />

        {/* Section 1: Top Hero / Info Split */}
        <TopSection>
          <Inner>
            <HeroGrid>
              <HeroCopy>
                <Eyebrow>GET HELP</Eyebrow>
                <PageTitle>You are welcome here. Come as you are.</PageTitle>
                <LeadText>
                  If groceries are hard to afford right now, the Rhema Food Bank is here for you every week. You do not
                  need to be a member of our church, and you will be treated with respect from the moment you arrive.
                </LeadText>
              </HeroCopy>

              <InfoCard>
                <h2>Weekly food bank</h2>

                <InfoRow>
                  <InfoIcon aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </InfoIcon>
                  <div>
                    <strong>Mondays &middot; 10:00 am &ndash; 12:00 pm</strong>
                    <span>First come, first served &middot; Closed on holidays</span>
                  </div>
                </InfoRow>

                <InfoRow>
                  <InfoIcon aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </InfoIcon>
                  <div>
                    <strong>995 Arrow Rd</strong>
                    <span>North York, ON M9M 2Z5 &middot; Use the rear entrance</span>
                  </div>
                </InfoRow>

                <InfoRow>
                  <InfoIcon aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </InfoIcon>
                  <div>
                    <strong>(416) 496-1794</strong>
                    <span>info@rhemaonline.ca</span>
                  </div>
                </InfoRow>

                <DirectionsBtn
                  href="https://www.google.com/maps/search/?api=1&query=995+Arrow+Rd+North+York+ON+M9M+2Z5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </DirectionsBtn>
              </InfoCard>
            </HeroGrid>
          </Inner>
        </TopSection>

        {/* Section 2: Your first visit, step by step */}
        <WhiteSection id="first-visit">
          <Inner>
            <SectionHeading>Your first visit, step by step</SectionHeading>
            <StepsGrid>
              {FIRST_VISIT_STEPS.map((item) => (
                <StepCard key={item.step}>
                  <StepBadge>{item.step}</StepBadge>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </StepCard>
              ))}
            </StepsGrid>
          </Inner>
        </WhiteSection>

        {/* Section 3: Holiday Grocery Bags */}
        <WhiteSection id="hampers">
          <Inner>
            <SplitRow>
              <MediaFrame $height="21rem">
                <img src={FB_MEDIA.holidayBags} alt="Christmas grocery bags stacked and ready for families" />
              </MediaFrame>
              <SplitCopy>
                <Eyebrow>HOLIDAY GROCERY BAGS</Eyebrow>
                <SectionHeading>A full Christmas table.</SectionHeading>
                <p>
                  Every Christmas we pack complete grocery bags with everything a family needs for a festive meal. This
                  year we are preparing about 300 bags. Sign up by scanning our QR code, or fill in a paper form if you
                  prefer. [When sign-up opens, and where to find the QR code and form]
                </p>
                <TextLink href="#faq">How to register &rarr;</TextLink>
              </SplitCopy>
            </SplitRow>
          </Inner>
        </WhiteSection>

        {/* Section 4: Clothing Support */}
        <WhiteSection id="clothing">
          <Inner>
            <SplitRow>
              <SplitCopy>
                <Eyebrow>CLOTHING SUPPORT</Eyebrow>
                <SectionHeading>Warm clothes, chosen by you.</SectionHeading>
                <p>
                  Thanks to donors from our church and across the community, we offer clothing for children and adults,
                  including winter coats. [Dates and how to access clothing support]
                </p>
              </SplitCopy>
              <MediaFrame $height="21rem">
                <img
                  src={FB_MEDIA.clothingSupport}
                  alt="Clothing racks sorted by section at a Rhema clothing boutique"
                />
              </MediaFrame>
            </SplitRow>
          </Inner>
        </WhiteSection>

        {/* Section 5: FAQ */}
        <WhiteSection id="faq" $borderTop>
          <Inner>
            <FaqContainer>
              <SectionHeading>Questions we hear often</SectionHeading>
              <FaqList>
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <FaqItem key={item.q}>
                      <FaqTrigger
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                      >
                        <Triangle $open={isOpen} aria-hidden="true">
                          &#9654;
                        </Triangle>
                        <span>{item.q}</span>
                      </FaqTrigger>
                      {isOpen && <FaqAnswer>{item.a}</FaqAnswer>}
                    </FaqItem>
                  );
                })}
              </FaqList>
            </FaqContainer>
          </Inner>
        </WhiteSection>
      </FoodBankPageWrapper>
    </>
  );
};

const TopSection = styled.section`
  background-color: ${FB_COLORS.softGreyBg};
  padding: 4.5rem 0;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 3rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const HeroCopy = styled.div``;

const PageTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.125rem, 4vw, 3.125rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${FB_COLORS.headingDark};
  padding: 0;
  margin: 0 0 1.25rem 0;
`;

const LeadText = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.03125rem;
  line-height: 1.68;
  color: ${FB_COLORS.bodyText};
  margin: 0;
`;

const InfoCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.875rem;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

  h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.375rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 1.5rem 0;
  }
`;

const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
  margin-bottom: 1.25rem;
  font-family: "Montserrat", sans-serif;

  strong {
    display: block;
    font-size: 0.9375rem;
    font-weight: 700;
    color: ${FB_COLORS.headingDark};
    margin-bottom: 0.15rem;
  }

  span {
    display: block;
    font-size: 0.84375rem;
    color: ${FB_COLORS.mutedText};
    line-height: 1.45;
  }
`;

const InfoIcon = styled.div`
  color: ${FB_COLORS.blue};
  margin-top: 0.1rem;
  flex-shrink: 0;
`;

const DirectionsBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 0.5rem;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.85rem 1.5rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: ${FB_COLORS.blueDark};
    color: #ffffff;
  }
`;

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  background-color: #ffffff;
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  padding: 1.75rem;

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
    font-size: 0.90625rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const StepBadge = styled.div`
  width: 2.125rem;
  height: 2.125rem;
  border-radius: 50%;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.125rem;
`;

const SplitRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3.25rem;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const SplitCopy = styled.div`
  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.96875rem;
    line-height: 1.7;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1.25rem 0;
  }
`;

const FaqContainer = styled.div`
  max-width: 48rem;
`;

const FaqList = styled.div`
  margin-top: 1.5rem;
  border-top: 1px solid ${FB_COLORS.borderGrey};
`;

const FaqItem = styled.div`
  border-bottom: 1px solid ${FB_COLORS.borderGrey};
`;

const FaqTrigger = styled.button`
  width: 100%;
  background: transparent;
  border: none;
  padding: 1.25rem 0;
  display: flex;
  align-items: center;
  gap: 0.875rem;
  text-align: left;
  cursor: pointer;
  font-family: "Montserrat", sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: ${FB_COLORS.headingDark};

  &:hover {
    color: ${FB_COLORS.blue};
  }
`;

const Triangle = styled.span<{ $open: boolean }>`
  font-size: 0.75rem;
  color: ${FB_COLORS.blue};
  transform: rotate(${(props) => (props.$open ? "90deg" : "0deg")});
  transition: transform 0.2s ease;
`;

const FaqAnswer = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: ${FB_COLORS.bodyText};
  padding: 0 0 1.25rem 1.625rem;
  margin: 0;
`;

export default GetHelpPage;
