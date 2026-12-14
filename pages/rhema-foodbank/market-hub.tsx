import Link from "next/link";
import styled from "styled-components";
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

const NEED_STATS = [
  { value: "4.06M", label: "food bank visits in Toronto this year, 333% more than in 2019" },
  { value: "84%", label: "of visits are from returning clients, up from 47% two years ago" },
  { value: "$8.33", label: "per person per day left for everything after rent" },
  { value: "2 in 3", label: "parents who use food banks have gone without food so their children could eat" },
];

const HUB_OFFERS = [
  {
    title: "Food Market",
    bg: "#EAF1F7",
    body: "Shoppers walk the aisles with a cart and a monthly points allowance, choosing what their family actually eats.",
    photoLabel: "A Rhema Food Bank volunteer sorting fresh corn for distribution, August 2025",
    photoSrc: FB_MEDIA.hubFoodMarket,
  },
  {
    title: "Clothing Market",
    bg: "#EFEBF3",
    body: "New and gently used clothing for every season and age, arranged like a store, with fitting rooms.",
    photoLabel: "Clothing racks and display tables at Rhema's 2018 Beautifully Restored pop-up boutique",
    photoSrc: FB_MEDIA.hubClothingMarket,
  },
  {
    title: "Pathways Hub",
    bg: "#EBEBEB",
    body: "Help with benefits, tax filing, jobs and newcomer settlement, plus a small community pharmacy on site.",
    photoLabel: "",
    photoSrc: "",
  },
  {
    title: "Pathways Mobile",
    bg: "#EAF1F7",
    body: "A mobile van that brings food, clothing and Pathways support directly to neighbours who can't come to us.",
    photoLabel: "",
    photoSrc: "",
  },
];

const FLOOR_ZONES = [
  { zone: "Food Market", sqft: "6,000" },
  { zone: "Warehouse and cold storage", sqft: "5,000" },
  { zone: "Clothing Market", sqft: "4,000" },
  { zone: "Support (volunteers, offices, family room)", sqft: "2,000" },
  { zone: "Pathways Hub and pharmacy", sqft: "1,500" },
  { zone: "Community Kitchen", sqft: "1,500" },
];

const YEAR_THREE_TARGETS = [
  { value: "1,200", label: "households a week" },
  { value: "60,000", label: "shopping visits a year" },
  { value: "1.5M lbs", label: "of food distributed" },
  { value: "50,000", label: "clothing items a year" },
  { value: "2,000", label: "Pathways clients served" },
  { value: "300", label: "active volunteers" },
];

const STAGES = [
  {
    step: "01",
    title: "Raise the funds",
    detail: "Build leadership pledges, confirm a site and secure capital partners across government, corporate and faith communities.",
  },
  {
    step: "02",
    title: "Early start — fall 2027",
    detail: "Starting from ~$1.0M, open the first phase of the market so families can begin shopping with choice while the full hub is completed.",
  },
  {
    step: "03",
    title: "Full Hub — $12.5M over 3 years",
    detail: "$11.0M to acquire, fit out and equip a permanent 20,000 sq ft home with two refrigerated trucks, and $1.5M for a core team and operations.",
  },
];

const INCOME_SOURCES = [
  "Government food-security and community hub funding",
  "Corporate sponsorships and in-kind supply partnerships",
  "Foundation multi-year operating and capital grants",
  "Faith community and individual monthly donors",
  "Pay-what-you-can market revenue reinvested in operations",
];

const PARTNER_TIERS = [
  { tier: "Founding Partner", amount: "$2,500,000", recognition: "Building naming, 10 years" },
  { tier: "Market Partner", amount: "$1,000,000", recognition: "Food or Clothing Market naming" },
  { tier: "Pathways Partner", amount: "$500,000", recognition: "Pathways Hub, Kitchen or Pathways Mobile" },
  { tier: "Aisle Sponsor", amount: "$100,000", recognition: "A named aisle in the market" },
  { tier: "Shelf Builder", amount: "$25,000", recognition: "Donor wall and guided tour" },
  { tier: "Neighbour", amount: "$1,000+", recognition: "Founding Neighbour recognition (or monthly)" },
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
                <Eyebrow $color="rgba(233, 213, 255, 0.85)">SPONSOR INVITATION &middot; 2027</Eyebrow>
                <HeroTitle>A market, not a line.</HeroTitle>
                <HeroBody>
                  The Rhema Community Market Hub: food, clothing and a path forward, under one roof in North York.
                  Neighbours shop with choice and dignity, free or pay-what-you-can, and get help toward stability.
                </HeroBody>
                <CtaRow>
                  <PrimaryCta href="#invest">Become a founding partner</PrimaryCta>
                  <SecondaryCta
                    type="button"
                    onClick={() => {
                      window.alert("Sponsor brief PDF will be linked here once published.");
                    }}
                  >
                    Download sponsor brief [PDF]
                  </SecondaryCta>
                </CtaRow>
              </HeroLeft>

              <ModelWrap>
                <MediaFrame $dark $height="21rem">
                  <img
                    src={FB_MEDIA.hubHeroModel}
                    alt="3-D concept model of the Rhema Community Market Hub, front entrance with welcome desk"
                  />
                </MediaFrame>
                <ModelCaption>
                  <span>3-D concept model</span>
                  <a href={FB_MEDIA.hubInteractive3D} target="_blank" rel="noopener noreferrer">
                    Explore it in 3-D &rarr;
                  </a>
                </ModelCaption>
              </ModelWrap>
            </HeroGrid>
          </Inner>
        </HeroSection>

        {/* Section 2: The Need on Our Doorstep */}
        <GreySection>
          <Inner>
            <Eyebrow>THE NEED ON OUR DOORSTEP</Eyebrow>
            <SectionHeading>Hunger in Toronto has become a long-term condition, not a short crisis.</SectionHeading>
            <FourGrid>
              {NEED_STATS.map((stat) => (
                <NeedCard key={stat.value}>
                  <div className="val">{stat.value}</div>
                  <div className="lbl">{stat.label}</div>
                </NeedCard>
              ))}
            </FourGrid>
            <SourceCaption>
              Source: Daily Bread Food Bank and North York Harvest, Who&apos;s Hungry Report 2026. Toronto City Council
              declared food insecurity an emergency in December 2024.
            </SourceCaption>
          </Inner>
        </GreySection>

        {/* Section 3: Our Food Bank Has Outgrown Its Walls */}
        <WhiteSection>
          <Inner>
            <OutgrownGrid>
              <div>
                <Eyebrow>OUR FOOD BANK HAS OUTGROWN ITS WALLS</Eyebrow>
                <SectionHeading>From 7 families a week in 2012 to 154 family visits a week today.</SectionHeading>
                <p style={{ color: FB_COLORS.bodyText, lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  Space and storage, not willingness, now limit how many more families we can serve. Every Monday we
                  turn a borrowed space into a food bank and pack it away two hours later.
                </p>
                <Link href={paths.rhemaFoodBankImpact} passHref legacyBehavior>
                  <TextLink>See our impact &rarr;</TextLink>
                </Link>
              </div>

              <CompareCallouts>
                <CalloutBox>
                  <div className="num">7</div>
                  <div className="lbl">families a week in 2012</div>
                </CalloutBox>
                <CalloutBox $accent>
                  <div className="num">154</div>
                  <div className="lbl">family visits a week today</div>
                </CalloutBox>
              </CompareCallouts>
            </OutgrownGrid>
          </Inner>
        </WhiteSection>

        {/* Section 4: What the Hub Offers */}
        <GreySection>
          <Inner>
            <Eyebrow>WHAT THE HUB OFFERS</Eyebrow>
            <SectionHeading>Shop with a cart and a monthly points allowance, free or pay-what-you-can.</SectionHeading>
            <OffersGrid>
              {HUB_OFFERS.map((offer) => (
                <OfferCard key={offer.title} $bg={offer.bg}>
                  {offer.photoSrc && (
                    <MediaFrame $height="12rem">
                      <img src={offer.photoSrc} alt={offer.photoLabel} loading="lazy" />
                    </MediaFrame>
                  )}
                  <h3>{offer.title}</h3>
                  <p>{offer.body}</p>
                </OfferCard>
              ))}
            </OffersGrid>
            <CutawayWrap>
              <MediaFrame $dark $aspectRatio="16 / 9">
                <img
                  src={FB_MEDIA.hubCutaway}
                  alt="Cutaway view of the concept model showing the welcome desk, Food Market, Clothing Market and warehouse"
                  loading="lazy"
                />
              </MediaFrame>
            </CutawayWrap>
          </Inner>
        </GreySection>

        {/* Section 5: Inside the Building */}
        <WhiteSection id="inside">
          <Inner>
            <InsideGrid>
              <div>
                <Eyebrow>INSIDE THE BUILDING</Eyebrow>
                <SectionHeading>20,000 sq ft, six zones</SectionHeading>
                <TableCard>
                  <ZonesTable>
                    <thead>
                      <tr>
                        <th scope="col">Zone</th>
                        <th scope="col" className="right">
                          Sq ft
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {FLOOR_ZONES.map((z) => (
                        <tr key={z.zone}>
                          <td>{z.zone}</td>
                          <td className="right">{z.sqft}</td>
                        </tr>
                      ))}
                      <tr className="total-row">
                        <td>Total</td>
                        <td className="right">20,000</td>
                      </tr>
                    </tbody>
                  </ZonesTable>
                </TableCard>
                <div style={{ marginTop: "1.25rem" }}>
                  <TextLink href={FB_MEDIA.hubInteractive3D} target="_blank" rel="noopener noreferrer">
                    Explore the Hub in 3-D &rarr;
                  </TextLink>
                </div>
              </div>

              <MediaFrame $dark $aspectRatio="4 / 3">
                <img
                  src={FB_MEDIA.hubAerialCutaway}
                  alt="Aerial cutaway of the concept model with zone labels, loading dock and parking"
                  loading="lazy"
                />
              </MediaFrame>
            </InsideGrid>
          </Inner>
        </WhiteSection>

        {/* Section 6: Year 3 Targets */}
        <GreySection>
          <Inner>
            <Eyebrow>YEAR 3 TARGETS</Eyebrow>
            <SectionHeading>Built for real scale in North York.</SectionHeading>
            <TargetsGrid>
              {YEAR_THREE_TARGETS.map((item) => (
                <TargetCard key={item.label}>
                  <div className="val">{item.value}</div>
                  <div className="lbl">{item.label}</div>
                </TargetCard>
              ))}
            </TargetsGrid>
            <SourceCaption style={{ marginTop: "1.25rem" }}>
              Targets reflect full Year 3 operations at 20,000 sq ft capacity.
            </SourceCaption>
          </Inner>
        </GreySection>

        {/* Section 7: Built in Stages */}
        <WhiteSection>
          <Inner>
            <Eyebrow>BUILT IN STAGES</Eyebrow>
            <SectionHeading>Early gifts produce results quickly.</SectionHeading>
            <StagesGrid>
              {STAGES.map((stage) => (
                <StageCard key={stage.step}>
                  <div className="step">{stage.step}</div>
                  <h3>{stage.title}</h3>
                  <p>{stage.detail}</p>
                </StageCard>
              ))}
            </StagesGrid>

            <ProtectedCallout>
              <h3>Your gift is protected</h3>
              <p>
                The Board of Directors oversees every dollar through an early 2027 progress report and an April 2027
                readiness check before major capital commitments are finalized.
              </p>
            </ProtectedCallout>
          </Inner>
        </WhiteSection>

        {/* Section 8: Built to Last */}
        <GreySection>
          <Inner>
            <Eyebrow>BUILT TO LAST</Eyebrow>
            <SectionHeading>Owning the building avoids about $400,000 a year in rent.</SectionHeading>
            <LastGrid>
              <LastStats>
                <LastStatBox>
                  <div className="val">$1.4M</div>
                  <div className="lbl">annual operating budget at full scale</div>
                </LastStatBox>
                <LastStatBox>
                  <div className="val">$23</div>
                  <div className="lbl">operating cost per shopping visit</div>
                </LastStatBox>
              </LastStats>

              <IncomeCard>
                <h3>Recurring income from five sources</h3>
                <ul>
                  {INCOME_SOURCES.map((src) => (
                    <li key={src}>{src}</li>
                  ))}
                </ul>
                <p className="note">Every partner receives a yearly impact report with audited figures.</p>
              </IncomeCard>
            </LastGrid>
          </Inner>
        </GreySection>

        {/* Section 9: Ways to Partner Table */}
        <InvestmentSection id="invest">
          <Inner>
            <Eyebrow $color="rgba(255, 255, 255, 0.8)">WAYS TO PARTNER</Eyebrow>
            <SectionHeading $color="#ffffff">Founding recognition &amp; giving tiers</SectionHeading>
            <InvestTableWrap>
              <InvestTable>
                <thead>
                  <tr>
                    <th scope="col">Tier</th>
                    <th scope="col">Gift</th>
                    <th scope="col">Recognition</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTNER_TIERS.map((row) => (
                    <tr key={row.tier}>
                      <td className="tier-name">{row.tier}</td>
                      <td className="tier-amt">{row.amount}</td>
                      <td>{row.recognition}</td>
                    </tr>
                  ))}
                </tbody>
              </InvestTable>
            </InvestTableWrap>
            <InKindNote>
              In-kind partners in food supply, trucking, refrigeration, shelving, design and legal services are also
              invited to join the founding team.
            </InKindNote>
          </Inner>
        </InvestmentSection>

        {/* Section 10: Leadership Contact Section */}
        <ContactSection id="contact-valentine">
          <Inner>
            <ContactCard>
              <div>
                <Eyebrow>LEADERSHIP CONVERSATIONS</Eyebrow>
                <SectionHeading>Be among the first partners in the Rhema Community Market Hub.</SectionHeading>
                <p className="leader">
                  <strong>Valentine Akuazaoku</strong>, CEO
                </p>
                <p className="details">
                  (416) 496-1794 &middot; info@rhemaonline.ca &middot; 300 Steeprock Dr., North York, ON M3J 2X1
                </p>
              </div>
              <ContactActions>
                <ContactBtn href="mailto:info@rhemaonline.ca?subject=Rhema%20Community%20Market%20Hub">
                  Contact Valentine
                </ContactBtn>
                <DeckBtn
                  type="button"
                  onClick={() => {
                    window.alert("Sponsor deck PDF will be linked here once published.");
                  }}
                >
                  Download sponsor deck [PDF]
                </DeckBtn>
              </ContactActions>
            </ContactCard>
            <Disclaimer>
              Rhema Christian Ministries Canada Inc. is a registered charity. The Community Market Hub is an independent
              initiative and is not affiliated with any unendorsed third-party organization.
            </Disclaimer>
          </Inner>
        </ContactSection>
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
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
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

const ModelWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const ModelCaption = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.78);

  a {
    color: #ffffff;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
`;

const GreySection = styled.section`
  background-color: ${FB_COLORS.softGreyBg};
  padding: 4.5rem 0;
`;

const WhiteSection = styled.section`
  background-color: #ffffff;
  padding: 4.5rem 0;
`;

const FourGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 1.5rem 0 1.25rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const NeedCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  .val {
    font-size: clamp(1.875rem, 2.8vw, 2.375rem);
    font-weight: 900;
    color: ${FB_COLORS.violet};
    margin-bottom: 0.35rem;
  }

  .lbl {
    font-size: 0.875rem;
    line-height: 1.5;
    color: ${FB_COLORS.bodyText};
  }
`;

const SourceCaption = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  color: ${FB_COLORS.mutedText};
  margin: 0;
`;

const OutgrownGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 3rem;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const CompareCallouts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
`;

const CalloutBox = styled.div<{ $accent?: boolean }>`
  background-color: ${(props) => (props.$accent ? FB_COLORS.blue : "#f4f5f7")};
  color: ${(props) => (props.$accent ? "#ffffff" : FB_COLORS.headingDark)};
  border-radius: 0.875rem;
  padding: 2rem 1.5rem;
  text-align: center;
  font-family: "Montserrat", sans-serif;

  .num {
    font-size: clamp(2.5rem, 4vw, 3.25rem);
    font-weight: 900;
    line-height: 1.05;
    margin-bottom: 0.35rem;
  }

  .lbl {
    font-size: 0.875rem;
    font-weight: 600;
    opacity: 0.9;
  }
`;

const OffersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const OfferCard = styled.div<{ $bg: string }>`
  background-color: ${(props) => props.$bg};
  border-radius: 0.875rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  h3 {
    font-size: 1.25rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 1.25rem 0 0.5rem 0;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const CutawayWrap = styled.div`
  margin-top: 1.5rem;
`;

const InsideGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const TableCard = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  overflow: hidden;
  margin-top: 1.25rem;
`;

const ZonesTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: "Montserrat", sans-serif;

  th,
  td {
    padding: 0.875rem 1.25rem;
    border-bottom: 1px solid ${FB_COLORS.borderGrey};
    font-size: 0.9375rem;
    text-align: left;
  }

  thead th {
    background-color: #f8fafc;
    font-weight: 700;
    color: ${FB_COLORS.headingDark};
  }

  .right {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  .total-row td {
    background-color: #f8fafc;
    font-weight: 800;
    color: ${FB_COLORS.blue};
    border-bottom: none;
  }
`;

const TargetsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const TargetCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem 1.5rem;
  font-family: "Montserrat", sans-serif;

  .val {
    font-size: clamp(1.875rem, 2.8vw, 2.5rem);
    font-weight: 900;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.3rem;
  }

  .lbl {
    font-size: 0.90625rem;
    font-weight: 600;
    color: ${FB_COLORS.bodyText};
  }
`;

const StagesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0 2rem;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const StageCard = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-top: 4px solid ${FB_COLORS.blue};
  border-radius: 0.75rem;
  padding: 1.75rem 1.5rem;
  font-family: "Montserrat", sans-serif;

  .step {
    font-size: 1.25rem;
    font-weight: 900;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.5rem;
  }

  h3 {
    font-size: 1.0625rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.65rem 0;
  }

  p {
    font-size: 0.90625rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const ProtectedCallout = styled.div`
  background-color: #f4f1f8;
  border-left: 4px solid ${FB_COLORS.violet};
  border-radius: 0.5rem;
  padding: 1.5rem 1.75rem;
  font-family: "Montserrat", sans-serif;

  h3 {
    font-size: 1.0625rem;
    font-weight: 800;
    color: ${FB_COLORS.violet};
    padding: 0;
    margin: 0 0 0.45rem 0;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }
`;

const LastGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 2.5rem;
  margin-top: 1.5rem;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const LastStats = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const LastStatBox = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem;
  font-family: "Montserrat", sans-serif;
  flex: 1;

  .val {
    font-size: 2.25rem;
    font-weight: 900;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.25rem;
  }

  .lbl {
    font-size: 0.9375rem;
    color: ${FB_COLORS.bodyText};
  }
`;

const IncomeCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 2rem;
  font-family: "Montserrat", sans-serif;

  h3 {
    font-size: 1.1875rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 1rem 0;
  }

  ul {
    margin: 0 0 1.25rem 0;
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    font-size: 0.9375rem;
    color: ${FB_COLORS.bodyText};
  }

  .note {
    font-size: 0.84375rem;
    font-weight: 600;
    color: ${FB_COLORS.mutedText};
    margin: 0;
  }
`;

const InvestmentSection = styled.section`
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  padding: 5rem 0;
`;

const InvestTableWrap = styled.div`
  margin-top: 1.5rem;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 0.75rem;
`;

const InvestTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: "Montserrat", sans-serif;
  text-align: left;

  th,
  td {
    padding: 1rem 1.35rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.18);
    font-size: 0.9375rem;
  }

  thead th {
    background-color: rgba(255, 255, 255, 0.1);
    font-weight: 800;
    color: #ffffff;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .tier-name {
    font-weight: 800;
    color: #ffffff;
  }

  .tier-amt {
    font-weight: 700;
    color: #dbeafe;
    white-space: nowrap;
  }
`;

const InKindNote = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.90625rem;
  color: rgba(255, 255, 255, 0.86);
  margin: 1.25rem 0 0 0;
`;

const ContactSection = styled.section`
  background-color: #ffffff;
  padding: 4.5rem 0;
`;

const ContactCard = styled.div`
  background-color: #f4f5f7;
  border-radius: 1rem;
  padding: 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;

  .leader {
    font-family: "Montserrat", sans-serif;
    font-size: 1rem;
    color: ${FB_COLORS.headingDark};
    margin: 0 0 0.35rem 0;
  }

  .details {
    font-family: "Montserrat", sans-serif;
    font-size: 0.90625rem;
    color: ${FB_COLORS.mutedText};
    margin: 0;
  }
`;

const ContactActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ContactBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${FB_COLORS.violet};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  padding: 0.85rem 1.75rem;
  border-radius: 0.375rem;
  text-decoration: none;

  &:hover {
    background-color: #533a70;
    color: #ffffff;
  }
`;

const DeckBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: ${FB_COLORS.blue};
  border: 1px solid ${FB_COLORS.blue};
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.7rem 1.5rem;
  border-radius: 0.375rem;
  cursor: pointer;

  &:hover {
    background-color: rgba(0, 84, 149, 0.06);
  }
`;

const Disclaimer = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.78125rem;
  line-height: 1.55;
  color: ${FB_COLORS.mutedText};
  margin: 1.5rem 0 0 0;
`;

export default MarketHubPage;
