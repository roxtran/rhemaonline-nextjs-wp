import Link from "next/link";
import { useState } from "react";
import styled, { css } from "styled-components";
import paths from "paths";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { Eyebrow, FB_COLORS, FoodBankPageWrapper, Inner, SectionHeading } from "components/foodbank/styles";

const MINI_STATS = [
  { value: "154", label: "family visits a week" },
  { value: "2,000+", label: "visits a quarter" },
  { value: "2012", label: "serving since" },
  { value: "Charity", label: "registered, board-governed" },
];

const PARTNER_TABS = [
  {
    id: "corporations",
    label: "Corporations",
    heading: "Feed your neighbours, engage your people.",
    copy: "Sponsor a distribution day or holiday grocery bags, bring your team for a volunteer shift, or give food, clothing or logistics in kind. Every partner gets a yearly impact report and recognition on this site.",
    bullets: [
      "Christmas grocery bag sponsorship ($300 fills one family's bag)",
      "Distribution day sponsor [amount]",
      "Equipment we need now: a refrigerator, a freezer and shelving",
      "Employee volunteer days and food drives",
      "In-kind food, clothing, trucking or tech",
      "Matching gift programs",
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    heading: "Measurable, community-rooted impact.",
    copy: "We track families and visits every week and can report outcomes against your priorities, from food security to newcomer settlement.",
    bullets: [
      "Operating grants for the weekly food bank",
      "Capital support for cold storage and space",
      "Multi-year funding for the Community Market Hub",
      "Annual outcome reporting",
    ],
  },
  {
    id: "government",
    label: "Government",
    heading: "A North York partner for Toronto’s food insecurity emergency.",
    copy: "Rhema is ready to work with all three levels of government to expand capacity where the need is highest.",
    bullets: [
      "City of Toronto: community food hub recognition, site support",
      "Ontario Trillium Foundation capital and Grow funding",
      "Federal food-infrastructure funding",
      "Letters of support from MPs and MPPs",
    ],
  },
  {
    id: "churches",
    label: "Churches and community",
    heading: "Neighbours helping neighbours.",
    copy: "Faith communities, schools and community groups can run drives, share volunteers and refer families who need support.",
    bullets: [
      "Food and coat drives",
      "Shared volunteer teams",
      "Referral partnerships with agencies",
      "Harvest Sunday offerings",
    ],
  },
];

const PartnerPage = () => {
  const [activeTab, setActiveTab] = useState("corporations");
  const currentTab = PARTNER_TABS.find((t) => t.id === activeTab) || PARTNER_TABS[0];

  return (
    <>
      <Meta title="Partner With Us | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Partner With Us" />

        {/* Section 1: Hero + 2x2 Stats Grid */}
        <TopSection>
          <Inner>
            <HeroGrid>
              <LeftCol>
                <Eyebrow>PARTNER WITH US</Eyebrow>
                <PageTitle>A proven local partner for food security in North York.</PageTitle>
                <LeadText>
                  Fourteen years of weekly service, twenty-fold growth and long-standing supply partnerships. We report
                  what your investment achieves, every year.
                </LeadText>
                <CtaRow>
                  <PrimaryBtn href="#contact">Start a conversation</PrimaryBtn>
                  <Link href={paths.rhemaFoodBankImpact} passHref legacyBehavior>
                    <SecondaryBtn>See our impact data</SecondaryBtn>
                  </Link>
                </CtaRow>
              </LeftCol>

              <StatsGrid>
                {MINI_STATS.map((stat) => (
                  <MiniStatCard key={stat.label}>
                    <div className="val">{stat.value}</div>
                    <div className="lbl">{stat.label}</div>
                  </MiniStatCard>
                ))}
              </StatsGrid>
            </HeroGrid>
          </Inner>
        </TopSection>

        {/* Section 2: How we work with (Interactive Tabs) */}
        <WhiteSection>
          <Inner>
            <SectionHeading>How we work with</SectionHeading>

            <TabsRow role="tablist" aria-label="Partner types">
              {PARTNER_TABS.map((tab) => (
                <TabButton
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === activeTab}
                  $active={tab.id === activeTab}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </TabButton>
              ))}
            </TabsRow>

            <TabPanel role="tabpanel">
              <TabLeft>
                <h3>{currentTab.heading}</h3>
                <p>{currentTab.copy}</p>
              </TabLeft>
              <TabBullets>
                {currentTab.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </TabBullets>
            </TabPanel>
          </Inner>
        </WhiteSection>

        {/* Section 3: Our partners */}
        <WhiteSection id="partners" $borderTop>
          <Inner>
            <SectionHeading>Our partners</SectionHeading>
            <PartnerCards>
              <PartnerCard>
                <LogoPlaceholder>Second Harvest logo</LogoPlaceholder>
                <p>
                  Canada&apos;s largest food rescue organization and our long-term supply partner. Their rescued,
                  nutritious food has kept our shelves stocked through the hardest years.
                </p>
              </PartnerCard>

              <PartnerCard>
                <LogoPlaceholder>Clothing donors</LogoPlaceholder>
                <p>
                  Our clothing support runs on the generosity of individuals, from our own congregation and across the
                  community. Winter coats are always needed.
                </p>
              </PartnerCard>
            </PartnerCards>

            <CommunityPartnersBlock>
              <Eyebrow>COMMUNITY PARTNERS</Eyebrow>
              <p>Neighbours who share the work of feeding North York with us.</p>
              <CommunityPills>
                <LogoPlaceholder>Black Creek Community Health Centre logo</LogoPlaceholder>
                <LogoPlaceholder>CAFCAN logo</LogoPlaceholder>
                <LogoPlaceholder>JCA logo</LogoPlaceholder>
              </CommunityPills>
            </CommunityPartnersBlock>
          </Inner>
        </WhiteSection>

        {/* Section 4: Bottom CTA Banner */}
        <BannerSection id="contact">
          <Inner>
            <BannerFlex>
              <BannerLeft>
                <SectionHeading $color="#ffffff">Let&apos;s talk about what we can build together.</SectionHeading>
                <p>
                  For food bank partnerships, email reception@rhemaonline.ca. For the Community Market Hub, download the
                  sponsor brief and deck, or contact Valentine Akuazaoku, CEO, at (416) 496-1794 or
                  info@rhemaonline.ca.
                </p>
              </BannerLeft>

              <BannerRight>
                <EmailBtn href="mailto:reception@rhemaonline.ca?subject=Rhema%20Food%20Bank%20Partnership">
                  Email us about partnering
                </EmailBtn>
                <SecondaryEmailBtn href="mailto:info@rhemaonline.ca?subject=Community%20Market%20Hub%20Partnership">
                  Email Valentine about the Market Hub
                </SecondaryEmailBtn>
                <PdfRow>
                  <CampaignLink
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      window.alert("Sponsor brief PDF will be linked here once published.");
                    }}
                  >
                    Sponsor brief [PDF]
                  </CampaignLink>
                  <CampaignLink
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      window.alert("Sponsor deck PDF will be linked here once published.");
                    }}
                  >
                    Sponsor deck [PDF]
                  </CampaignLink>
                </PdfRow>
                <Link href={paths.rhemaFoodBankMarketHub} passHref legacyBehavior>
                  <CampaignLink>Or explore the Market Hub campaign &rarr;</CampaignLink>
                </Link>
              </BannerRight>
            </BannerFlex>
          </Inner>
        </BannerSection>
      </FoodBankPageWrapper>
    </>
  );
};

const TopSection = styled.section`
  background-color: #f7f8fa;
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

const LeftCol = styled.div``;

const PageTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.125rem, 4vw, 3rem);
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
  line-height: 1.65;
  color: ${FB_COLORS.bodyText};
  margin: 0 0 1.75rem 0;
`;

const CtaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${FB_COLORS.violet};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.85rem 1.5rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: #533a70;
    color: #ffffff;
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: ${FB_COLORS.blue};
  border: 1.5px solid ${FB_COLORS.blue};
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  padding: 0.8rem 1.45rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: rgba(0, 84, 149, 0.06);
    color: ${FB_COLORS.blue};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
`;

const MiniStatCard = styled.div`
  background-color: #ffffff;
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  .val {
    font-size: clamp(1.625rem, 2.5vw, 2.125rem);
    font-weight: 900;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.25rem;
  }

  .lbl {
    font-size: 0.84375rem;
    font-weight: 600;
    color: ${FB_COLORS.bodyText};
  }
`;

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
`;

const TabsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1.25rem 0 1.75rem;
`;

const TabButton = styled.button<{ $active: boolean }>`
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.65rem 1.25rem;
  border-radius: 9999px;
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

const TabPanel = styled.div`
  background-color: #f4f5f7;
  border-radius: 0.875rem;
  padding: 2.25rem;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 2.5rem;
  align-items: start;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const TabLeft = styled.div`
  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.375rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.85rem 0;
  }

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const TabBullets = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${FB_COLORS.headingDark};
`;

const PartnerCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const PartnerCard = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  padding: 1.75rem;

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const LogoPlaceholder = styled.div`
  display: inline-block;
  background-color: ${FB_COLORS.softGreyBg};
  color: #55595e;
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.65rem 1.25rem;
  border-radius: 0.5rem;
  margin-bottom: 1.25rem;
`;

const BannerSection = styled.section`
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  padding: 4.5rem 0;
`;

const BannerFlex = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;
  flex-wrap: wrap;
`;

const BannerLeft = styled.div`
  max-width: 36rem;

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.96875rem;
    color: rgba(255, 255, 255, 0.88);
    margin: 0;
  }
`;

const BannerRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
`;

const EmailBtn = styled.a`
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

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

const CommunityPartnersBlock = styled.div`
  margin-top: 2.5rem;
  padding-top: 2.25rem;
  border-top: 1px solid ${FB_COLORS.borderGrey};

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.96875rem;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1.25rem 0;
  }
`;

const CommunityPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.875rem;

  ${LogoPlaceholder} {
    margin-bottom: 0;
  }
`;

const SecondaryEmailBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.65);
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.7rem 1.35rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }
`;

const PdfRow = styled.div`
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
`;

const CampaignLink = styled.a`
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

export default PartnerPage;
