import Meta from "components/common/meta";
import CommunityTestimonial from "components/foodbank/CommunityTestimonial";
import FoodBankHero from "components/foodbank/FoodBankHero";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import GiftAtWork from "components/foodbank/GiftAtWork";
import ImpactStats from "components/foodbank/ImpactStats";
import NextChapter from "components/foodbank/NextChapter";
import OurStory from "components/foodbank/OurStory";
import VolunteerAndPartner from "components/foodbank/VolunteerAndPartner";
import WhatWeDo from "components/foodbank/WhatWeDo";
import styled from "styled-components";

const RhemaFoodBankPage = () => {
  const pageTitle = "Rhema Food Bank";
  const pageImage = "/img/foodbank/new/10.jpg";

  return (
    <>
      <Meta title={pageTitle} ogImage={pageImage} />
      <PageWrapper>
        <FoodBankSubHeader />
        <FoodBankHero />
        <ImpactStats />
        <OurStory />
        <WhatWeDo />
        <CommunityTestimonial />
        <GiftAtWork />
        <VolunteerAndPartner />
        <NextChapter />
      </PageWrapper>
    </>
  );
};

const PageWrapper = styled.div`
  width: 100%;
  padding-top: 5rem;
  background-color: #ffffff;
`;

export default RhemaFoodBankPage;
