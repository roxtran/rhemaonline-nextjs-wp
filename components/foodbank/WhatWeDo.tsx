import styled from "styled-components";
import { Eyebrow, FB_COLORS, Inner, SectionHeading } from "./styles";

const SERVICES = [
  {
    title: "Weekly food bank",
    description:
      "Nutritious groceries every week, much of it rescued food from our long-term partner Second Harvest.",
    highlighted: false,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: "Holiday grocery bags",
    description:
      "About 300 complete Christmas grocery bags this year, so no household spends the holiday without dinner.",
    highlighted: false,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    title: "Clothing support",
    description:
      "Coats and clothing given by neighbours, inside the church and across the community, so families can choose what fits.",
    highlighted: false,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      </svg>
    ),
  },
  {
    title: "Coming next: Community Market Hub",
    description:
      "A 20,000 sq ft market where neighbours shop for food and clothing with choice and dignity.",
    highlighted: true,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const WhatWeDo = () => {
  return (
    <WhatWeDoSection id="what-we-do">
      <Inner>
        <HeaderBlock>
          <Eyebrow>WHAT WE DO</Eyebrow>
          <SectionHeading>Food on the table, clothes on their backs, and a way forward.</SectionHeading>
        </HeaderBlock>

        <CardsGrid>
          {SERVICES.map((item) => (
            <ServiceCard key={item.title} $highlighted={item.highlighted}>
              <IconBox $highlighted={item.highlighted}>{item.icon}</IconBox>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </ServiceCard>
          ))}
        </CardsGrid>
      </Inner>
    </WhatWeDoSection>
  );
};

const WhatWeDoSection = styled.section`
  width: 100%;
  background-color: ${FB_COLORS.softGreyBg};
  padding: 5rem 0;
`;

const HeaderBlock = styled.div`
  max-width: 36rem;
  margin-bottom: 2.5rem;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.div<{ $highlighted: boolean }>`
  background-color: ${(props) => (props.$highlighted ? FB_COLORS.blue : "#ffffff")};
  color: ${(props) => (props.$highlighted ? "#ffffff" : FB_COLORS.headingDark)};
  border-radius: 0.75rem;
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.125rem;
    font-weight: 800;
    line-height: 1.3;
    color: ${(props) => (props.$highlighted ? "#ffffff" : FB_COLORS.headingDark)};
    padding: 0;
    margin: 0 0 0.75rem 0;
  }

  p {
    font-family: "Montserrat", sans-serif;
    font-size: 0.90625rem;
    line-height: 1.6;
    color: ${(props) => (props.$highlighted ? "rgba(255, 255, 255, 0.9)" : FB_COLORS.bodyText)};
    margin: 0;
  }
`;

const IconBox = styled.div<{ $highlighted: boolean }>`
  color: ${(props) => (props.$highlighted ? "#B5D9EE" : FB_COLORS.blue)};
  margin-bottom: 1.125rem;
`;

export default WhatWeDo;
