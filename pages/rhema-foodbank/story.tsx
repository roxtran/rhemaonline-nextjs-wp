import Link from "next/link";
import styled, { css } from "styled-components";
import paths from "paths";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { Eyebrow, FB_COLORS, FoodBankPageWrapper, Inner, PhotoPlaceholder, SectionHeading } from "components/foodbank/styles";

const TIMELINE = [
  {
    year: "1999",
    title: "Rhema is founded",
    description: "A small congregation in Toronto.",
    variant: "blue" as const,
  },
  {
    year: "2012",
    title: "The food bank begins",
    description: "About 30 families a month from our congregation.",
    variant: "blue" as const,
  },
  {
    year: "2015",
    title: "Doors open to all",
    description: "About 45 families a month from across the community.",
    variant: "blue" as const,
  },
  {
    year: "2020",
    title: "Through COVID",
    description: "[How we kept serving during the pandemic]",
    variant: "blue" as const,
  },
  {
    year: "2026",
    title: "154 families a week",
    description: "2,000+ family visits each quarter.",
    variant: "violet-top" as const,
  },
  {
    year: "2028",
    title: "Community Market Hub",
    description: "Target opening →",
    variant: "violet-solid" as const,
    href: `${paths.rhemaFoodBank}#market-hub`,
  },
];

const GALLERY_GROUPS = [
  {
    heading: "The early years and before COVID",
    slots: ["First shelves, 2012", "Volunteers packing bags", "Opening to the community, 2015", "Christmas Luncheon"],
  },
  {
    heading: "During COVID",
    slots: ["Masked volunteers", "Distancing lineup", "Contactless pickup", "Second Harvest delivery"],
  },
  {
    heading: "Today",
    slots: ["Distribution day", "Holiday grocery bags", "Brands for Canada clothing", "Volunteer team"],
  },
];

const STORIES = [
  {
    quote: '"Rhema Food Bank is not just providing groceries; they are providing a lifeline to families."',
    author: "Henry",
    role: "father of three, client for 2+ years",
  },
  {
    quote: '"[Volunteer story: why they serve every week.]"',
    author: "[Name]",
    role: "volunteer since [year]",
  },
  {
    quote: '"[Partner quote, e.g. from Second Harvest, on Rhema\'s reliability.]"',
    author: "[Name, title]",
    role: "[partner organization]",
  },
];

const StoryPage = () => {
  return (
    <>
      <Meta title="Our Story & Gallery | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Our Story & Gallery" />

        {/* Section 1: Hero + 6-Card Timeline */}
        <WhiteSection>
          <Inner>
            <IntroBlock>
              <Eyebrow>OUR STORY</Eyebrow>
              <PageTitle>Fourteen years of showing up, week after week.</PageTitle>
              <LeadText>
                Rhema Christian Ministries began in 1999 under Senior Pastor Orim M. Meikle with a simple mandate:
                Changing and Affecting Lives. For many of our neighbours, that change starts with an empty fridge.
              </LeadText>
            </IntroBlock>

            <TimelineGrid>
              {TIMELINE.map((item) => (
                <TimelineCard key={item.year} $variant={item.variant}>
                  <div className="year">{item.year}</div>
                  <h3>{item.title}</h3>
                  {item.href ? (
                    <Link href={item.href} passHref legacyBehavior>
                      <a className="card-link">{item.description}</a>
                    </Link>
                  ) : (
                    <p>{item.description}</p>
                  )}
                </TimelineCard>
              ))}
            </TimelineGrid>
          </Inner>
        </WhiteSection>

        {/* Section 2: Pastor Video + Pull Quote */}
        <WhiteSection $borderTop>
          <Inner>
            <VideoGrid>
              <PhotoPlaceholder $dark $minHeight="20rem">
                Video: 2-minute message from Senior Pastor Orim M. Meikle
              </PhotoPlaceholder>
              <QuoteBlock>
                <SectionHeading>
                  &ldquo;[Short pull quote from the pastor&apos;s message about why Rhema feeds its neighbours.]&rdquo;
                </SectionHeading>
                <PastorName>Senior Pastor Orim M. Meikle</PastorName>
              </QuoteBlock>
            </VideoGrid>
          </Inner>
        </WhiteSection>

        {/* Section 3: Gallery */}
        <WhiteSection $borderTop>
          <Inner>
            <SectionHeading>Gallery</SectionHeading>
            <SubCopy>Drop photos into each slot. Families appear only with written consent.</SubCopy>

            <GalleryGroups>
              {GALLERY_GROUPS.map((group) => (
                <GalleryGroup key={group.heading}>
                  <h3>{group.heading}</h3>
                  <GalleryGrid>
                    {group.slots.map((slot) => (
                      <PhotoPlaceholder key={slot} $minHeight="12rem">
                        {slot}
                      </PhotoPlaceholder>
                    ))}
                  </GalleryGrid>
                </GalleryGroup>
              ))}
            </GalleryGroups>
          </Inner>
        </WhiteSection>

        {/* Section 4: Stories from our community */}
        <StoriesSection id="stories">
          <Inner>
            <SectionHeading>Stories from our community</SectionHeading>
            <StoriesGrid>
              {STORIES.map((story) => (
                <StoryCard key={story.author + story.role}>
                  <p className="quote">{story.quote}</p>
                  <div className="meta">
                    <strong>{story.author}</strong>
                    <span>, {story.role}</span>
                  </div>
                </StoryCard>
              ))}
            </StoriesGrid>
          </Inner>
        </StoriesSection>
      </FoodBankPageWrapper>
    </>
  );
};

const WhiteSection = styled.section<{ $borderTop?: boolean }>`
  background-color: #ffffff;
  padding: 4.5rem 0;
  border-top: ${(props) => (props.$borderTop ? `1px solid ${FB_COLORS.borderGrey}` : "none")};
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
  line-height: 1.68;
  color: ${FB_COLORS.bodyText};
  margin: 0;
`;

const TimelineGrid = styled.div`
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

const TimelineCard = styled.div<{ $variant: "blue" | "violet-top" | "violet-solid" }>`
  border-radius: 0.75rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  ${(props) =>
    props.$variant === "blue" &&
    css`
      background-color: #ffffff;
      border: 1px solid ${FB_COLORS.borderGrey};
      border-top: 4px solid ${FB_COLORS.blue};

      .year {
        color: ${FB_COLORS.blue};
      }
    `}

  ${(props) =>
    props.$variant === "violet-top" &&
    css`
      background-color: #ffffff;
      border: 1px solid ${FB_COLORS.borderGrey};
      border-top: 4px solid ${FB_COLORS.violet};

      .year {
        color: ${FB_COLORS.violet};
      }
    `}

  ${(props) =>
    props.$variant === "violet-solid" &&
    css`
      background-color: ${FB_COLORS.violet};
      color: #ffffff;

      .year {
        color: #e9d5ff;
      }

      h3 {
        color: #ffffff;
      }
    `}

  .year {
    font-size: 1.375rem;
    font-weight: 900;
    margin-bottom: 0.35rem;
  }

  h3 {
    font-size: 1.03125rem;
    font-weight: 800;
    padding: 0;
    margin: 0 0 0.5rem 0;
    color: ${(props) => (props.$variant === "violet-solid" ? "#ffffff" : FB_COLORS.headingDark)};
  }

  p {
    font-size: 0.875rem;
    line-height: 1.55;
    color: ${FB_COLORS.bodyText};
    margin: 0;
  }

  .card-link {
    font-size: 0.875rem;
    font-weight: 700;
    color: #ffffff;
    text-decoration: underline;
    text-underline-offset: 0.25rem;
  }
`;

const VideoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3rem;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const QuoteBlock = styled.div``;

const PastorName = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  color: ${FB_COLORS.violet};
`;

const SubCopy = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  color: ${FB_COLORS.mutedText};
  margin: 0 0 2.25rem 0;
`;

const GalleryGroups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const GalleryGroup = styled.div`
  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.125rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 1rem 0;
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const StoriesSection = styled.section`
  background-color: ${FB_COLORS.softGreyBg};
  padding: 5rem 0;
`;

const StoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const StoryCard = styled.div`
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-family: "Montserrat", sans-serif;

  .quote {
    font-size: 0.96875rem;
    font-weight: 600;
    line-height: 1.6;
    color: ${FB_COLORS.headingDark};
    margin: 0 0 1.25rem 0;
  }

  .meta {
    font-size: 0.875rem;
    color: ${FB_COLORS.mutedText};

    strong {
      color: ${FB_COLORS.headingDark};
    }
  }
`;

export default StoryPage;
