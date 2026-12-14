import Link from "next/link";
import styled from "styled-components";
import paths from "paths";
import { FB_MEDIA } from "./media";
import { FB_COLORS, Inner, MediaFrame } from "./styles";

const PARTNERS = [
  "Second Harvest logo",
  "Black Creek Community Health Centre logo",
  "CAFCAN logo",
  "JCA logo",
];

const VolunteerAndPartner = () => {
  return (
    <SectionWrapper id="get-involved">
      <Inner>
        <CardsGrid>
          <ActionCard>
            <MediaFrame $height="13.5rem">
              <img src={FB_MEDIA.volunteerCard} alt="Volunteers packing Christmas grocery bags, 2024" />
            </MediaFrame>
            <CardBody>
              <h2>Give a few hours. Feed a neighbourhood.</h2>
              <p>
                Sort, pack, drive, welcome families or help with our Community Christmas Luncheon. No experience needed.
              </p>
              <Link href={paths.rhemaFoodBankVolunteer} passHref legacyBehavior>
                <ActionButton>Volunteer with us</ActionButton>
              </Link>
            </CardBody>
          </ActionCard>

          <ActionCard>
            <MediaFrame $height="13.5rem">
              <img
                src={FB_MEDIA.partnerCard}
                alt="The Rhema Food Bank team sorting fresh corn beside a donor-sponsored Second Harvest truck, August 2025"
              />
            </MediaFrame>
            <CardBody>
              <h2>Partner with a food bank that shows up every week.</h2>
              <p>
                Corporations, foundations, government and churches: join Second Harvest and our community partners in
                feeding North York.
              </p>
              <Link href={paths.rhemaFoodBankPartner} passHref legacyBehavior>
                <ActionButton>Explore partnerships</ActionButton>
              </Link>
            </CardBody>
          </ActionCard>
        </CardsGrid>

        <PartnerStrip id="partners">
          <PartnerLabel>Proud to work alongside</PartnerLabel>
          <PartnerPills>
            {PARTNERS.map((name) => (
              <PartnerPill key={name}>{name}</PartnerPill>
            ))}
          </PartnerPills>
        </PartnerStrip>
      </Inner>
    </SectionWrapper>
  );
};

const SectionWrapper = styled.section`
  width: 100%;
  background-color: #ffffff;
  padding: 5rem 0 4rem;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const ActionCard = styled.div`
  border: 1px solid ${FB_COLORS.borderGrey};
  border-radius: 0.75rem;
  padding: 1.5rem;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
`;

const CardBody = styled.div`
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;

  h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    line-height: 1.25;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.75rem 0;
  }

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1.5rem 0;
    flex: 1;
  }
`;

const ActionButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  font-family: "Montserrat", sans-serif;
  font-size: 0.90625rem;
  font-weight: 700;
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: ${FB_COLORS.blueDark};
    color: #ffffff;
  }
`;

const PartnerStrip = styled.div`
  margin-top: 3.75rem;
  padding-top: 2.5rem;
  border-top: 1px solid ${FB_COLORS.borderGrey};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const PartnerLabel = styled.span`
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  color: ${FB_COLORS.headingDark};
`;

const PartnerPills = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PartnerPill = styled.div`
  background-color: ${FB_COLORS.softGreyBg};
  color: #55595e;
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.65rem 1.35rem;
  border-radius: 0.5rem;
`;

export default VolunteerAndPartner;
