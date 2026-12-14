import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_MEDIA } from "./media";
import { Eyebrow, FB_COLORS, Inner, MediaFrame, SectionHeading } from "./styles";

const HUB_STATS = [
  { value: "1,200", label: "households a week by Year 3" },
  { value: "20,000", label: "sq ft, owned by a charity" },
  { value: "2027", label: "first market opens, as early as fall" },
];

const NextChapter = () => {
  return (
    <NextChapterSection id="market-hub">
      <Inner>
        <SplitGrid>
          <LeftCol>
            <Eyebrow $color="rgba(233, 213, 255, 0.85)">THE NEXT CHAPTER</Eyebrow>
            <SectionHeading $color="#ffffff">A market, not a line.</SectionHeading>
            <HubBody>
              Space and storage, not willingness, now limit how many more families we can serve. The Rhema Community
              Market Hub is a 20,000 sq ft market in North York where neighbours choose their own food and clothing,
              free or pay-what-you-can, and get help toward stability under the same roof.
            </HubBody>

            <MiniStatsRow>
              {HUB_STATS.map((item) => (
                <MiniStat key={item.label}>
                  <div className="val">{item.value}</div>
                  <div className="lbl">{item.label}</div>
                </MiniStat>
              ))}
            </MiniStatsRow>

            <Link href={paths.rhemaFoodBankMarketHub} passHref legacyBehavior>
              <DiscoverBtn>Discover the Market Hub</DiscoverBtn>
            </Link>
          </LeftCol>

          <MediaFrame $dark $height="23rem">
            <img
              src={FB_MEDIA.marketHubTeaser}
              alt="3-D concept model of the Rhema Community Market Hub building and parking"
            />
          </MediaFrame>
        </SplitGrid>
      </Inner>
    </NextChapterSection>
  );
};

const NextChapterSection = styled.section`
  width: 100%;
  background-color: ${FB_COLORS.violet};
  color: #ffffff;
  padding: 5.5rem 0;
`;

const SplitGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.95fr);
  gap: 3.5rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const LeftCol = styled.div``;

const HubBody = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.96875rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.88);
  margin: 0 0 2rem 0;
`;

const MiniStatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 2.25rem;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const MiniStat = styled.div`
  .val {
    font-family: "Montserrat", sans-serif;
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    font-weight: 900;
    line-height: 1.1;
    color: #e9d5ff;
    margin-bottom: 0.35rem;
  }

  .lbl {
    font-family: "Montserrat", sans-serif;
    font-size: 0.8125rem;
    line-height: 1.4;
    color: rgba(255, 255, 255, 0.78);
  }
`;

const DiscoverBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: ${FB_COLORS.violet};
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  padding: 0.875rem 1.75rem;
  border-radius: 0.375rem;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: #f3f6fa;
    color: ${FB_COLORS.violet};
  }
`;

export default NextChapter;
