import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_MEDIA } from "./media";
import { Eyebrow, FB_COLORS, Inner, MediaFrame, SectionHeading, TextLink } from "./styles";

const OurStory = () => {
  return (
    <StorySection id="our-story">
      <Inner>
        <SplitGrid>
          <MediaFrame $height="24rem">
            <img src={FB_MEDIA.ourStory} alt="A volunteer stocking the early food bank pantry shelves, 2014" />
          </MediaFrame>

          <StoryCopy>
            <Eyebrow>OUR STORY</Eyebrow>
            <SectionHeading>It started with seven families and a church that refused to look away.</SectionHeading>
            <p>
              In 2012, Rhema Christian Ministries began quietly sharing groceries with about 30 families a month from
              our own congregation. In 2015 we opened the doors to the whole neighbourhood. Through the pandemic and the
              cost-of-living crisis that followed, the line kept growing, and so did we.
            </p>
            <p>
              Today we serve about 154 families every week: working parents after a shift, newcomers rebuilding careers,
              seniors on fixed incomes. Many now come every week, not once in a crisis.
            </p>
            <Link href={paths.rhemaFoodBankStory} passHref legacyBehavior>
              <TextLink>Read our story and see the photos &rarr;</TextLink>
            </Link>
          </StoryCopy>
        </SplitGrid>
      </Inner>
    </StorySection>
  );
};

const StorySection = styled.section`
  width: 100%;
  background-color: #ffffff;
  padding: 5rem 0;
`;

const SplitGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 3.5rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

const StoryCopy = styled.div`
  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.96875rem;
    line-height: 1.7;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1.25rem 0;
  }
`;

export default OurStory;
