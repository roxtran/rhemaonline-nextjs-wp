import { FormEvent, useState } from "react";
import styled from "styled-components";
import Meta from "components/common/meta";
import FoodBankSubHeader from "components/foodbank/FoodBankSubHeader";
import { Eyebrow, FB_COLORS, FoodBankPageWrapper, Inner, SectionHeading } from "components/foodbank/styles";

const WAYS_TO_SERVE = [
  {
    title: "Sort and pack",
    description: "Unload deliveries, check dates and pack family bags.",
    meta: "[Day, time] · [X] hrs",
  },
  {
    title: "Welcome families",
    description: "Greet guests, register households and keep the line moving with warmth.",
    meta: "[Day, time] · [X] hrs",
  },
  {
    title: "Drive and collect",
    description: "Collect groceries from partners and help with deliveries [confirm routes].",
    meta: "Valid licence required",
  },
  {
    title: "Admin and outreach",
    description: "Data entry, phone calls and help with our Community Christmas Luncheon.",
    meta: "Flexible",
  },
];

const VolunteerPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Sort and pack");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Meta title="Volunteer | Rhema Food Bank" ogImage="/img/foodbank/new/10.jpg" />
      <FoodBankPageWrapper>
        <FoodBankSubHeader breadcrumb="Volunteer" />

        {/* Section 1: Full-Bleed Hero */}
        <HeroSection>
          <PhotoSlotCaption aria-hidden="true">
            Photo: volunteer team laughing while sorting food
          </PhotoSlotCaption>
          <Inner>
            <HeroContent>
              <Eyebrow $color="rgba(219, 234, 254, 0.85)">VOLUNTEER</Eyebrow>
              <HeroTitle>The shelves don&apos;t stock themselves.</HeroTitle>
              <HeroBody>
                Our volunteers gave 765 hours this year. Give a morning, a month or a season, and meet the neighbours
                you&apos;re feeding.
              </HeroBody>
            </HeroContent>
          </Inner>
        </HeroSection>

        {/* Section 2: Ways to serve */}
        <WaysSection>
          <Inner>
            <SectionHeading>Ways to serve</SectionHeading>
            <WaysGrid>
              {WAYS_TO_SERVE.map((item) => (
                <WayCard key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="meta">{item.meta}</div>
                </WayCard>
              ))}
            </WaysGrid>
          </Inner>
        </WaysSection>

        {/* Section 3: Groups & Students + Sign-Up Form */}
        <WhiteSection>
          <Inner>
            <SignupGrid>
              <LeftCol>
                <SectionHeading>Groups and students welcome</SectionHeading>
                <BodyCopy>
                  Bring your team for a corporate volunteer day, or earn Ontario high-school community involvement hours
                  with us. [Minimum age and supervision rules]
                </BodyCopy>

                <QuoteBox>
                  <p>&ldquo;[Volunteer quote about what serving here means to them.]&rdquo;</p>
                  <span>[Name], volunteer since [year]</span>
                </QuoteBox>
              </LeftCol>

              <FormCard>
                <h2>Sign up to volunteer</h2>
                {submitted ? (
                  <SuccessBox>
                    <strong>Thank you{firstName ? `, ${firstName}` : ""}!</strong>
                    <p>
                      Your interest in <strong>{role}</strong> has been recorded. Our volunteer coordinator will reach
                      out to {email || "you"} soon.
                    </p>
                    <ResetBtn type="button" onClick={() => setSubmitted(false)}>
                      Submit another sign-up
                    </ResetBtn>
                  </SuccessBox>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <NameRow>
                      <Field>
                        <label htmlFor="vol-first">First name</label>
                        <input
                          id="vol-first"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                      </Field>
                      <Field>
                        <label htmlFor="vol-last">Last name</label>
                        <input
                          id="vol-last"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                        />
                      </Field>
                    </NameRow>

                    <Field>
                      <label htmlFor="vol-email">Email</label>
                      <input
                        id="vol-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </Field>

                    <Field>
                      <label htmlFor="vol-role">I&apos;d like to help with</label>
                      <select id="vol-role" value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="Sort and pack">Sort and pack</option>
                        <option value="Welcome families">Welcome families</option>
                        <option value="Drive and collect">Drive and collect</option>
                        <option value="Admin and outreach">Admin and outreach</option>
                        <option value="Group volunteer day">Group volunteer day</option>
                      </select>
                    </Field>

                    <SubmitBtn type="submit">Send my sign-up</SubmitBtn>
                    <HelperNote>
                      We reply within [X] days. In WordPress this is a Gravity Forms or WPForms form.
                    </HelperNote>
                  </form>
                )}
              </FormCard>
            </SignupGrid>
          </Inner>
        </WhiteSection>
      </FoodBankPageWrapper>
    </>
  );
};

const HeroSection = styled.section`
  position: relative;
  background: linear-gradient(105deg, ${FB_COLORS.heroStart} 0%, ${FB_COLORS.heroMid} 50%, ${FB_COLORS.heroEnd} 100%);
  color: #ffffff;
  padding: clamp(4rem, 7vw, 6rem) 0;
  overflow: hidden;
`;

const PhotoSlotCaption = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 2rem 3rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.28);
  pointer-events: none;

  @media (max-width: 900px) {
    display: none;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 39rem;
`;

const HeroTitle = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(2.125rem, 4.2vw, 3.25rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #ffffff;
  padding: 0;
  margin: 0 0 1rem 0;
`;

const HeroBody = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 1.03125rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
`;

const WaysSection = styled.section`
  background-color: #f4f5f7;
  padding: 4.5rem 0;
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
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  font-family: "Montserrat", sans-serif;

  h3 {
    font-size: 1.0625rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 0.65rem 0;
  }

  p {
    font-size: 0.875rem;
    line-height: 1.6;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1rem 0;
    flex: 1;
  }

  .meta {
    font-size: 0.8125rem;
    font-weight: 700;
    color: ${FB_COLORS.blue};
  }
`;

const WhiteSection = styled.section`
  background-color: #ffffff;
  padding: 5rem 0;
`;

const SignupGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 3.25rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

const LeftCol = styled.div``;

const BodyCopy = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.96875rem;
  line-height: 1.7;
  color: ${FB_COLORS.bodyText};
  margin: 0 0 1.75rem 0;
`;

const QuoteBox = styled.div`
  background-color: ${FB_COLORS.softGreyBg};
  border-radius: 0.75rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  p {
    font-size: 0.9375rem;
    font-weight: 600;
    line-height: 1.6;
    color: ${FB_COLORS.headingDark};
    margin: 0 0 0.65rem 0;
  }

  span {
    font-size: 0.8125rem;
    color: ${FB_COLORS.mutedText};
  }
`;

const FormCard = styled.div`
  background-color: #f4f5f7;
  border-radius: 1rem;
  padding: 2rem;

  h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.375rem;
    font-weight: 800;
    color: ${FB_COLORS.headingDark};
    padding: 0;
    margin: 0 0 1.25rem 0;
  }
`;

const NameRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;

  label {
    font-family: "Montserrat", sans-serif;
    font-size: 0.8125rem;
    font-weight: 700;
    color: ${FB_COLORS.headingDark};
    margin-bottom: 0.35rem;
  }

  input,
  select {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    padding: 0.7rem 0.85rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    background-color: #ffffff;
    color: ${FB_COLORS.headingDark};

    &:focus {
      outline: none;
      border-color: ${FB_COLORS.blue};
    }
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  border: none;
  border-radius: 0.375rem;
  padding: 0.9rem 1.5rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;
  font-weight: 800;
  cursor: pointer;
  margin-top: 0.25rem;

  &:hover {
    background-color: ${FB_COLORS.blueDark};
  }
`;

const HelperNote = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 0.78125rem;
  color: ${FB_COLORS.mutedText};
  margin: 0.75rem 0 0 0;
`;

const SuccessBox = styled.div`
  background-color: #ffffff;
  border: 1px solid ${FB_COLORS.blue};
  border-radius: 0.75rem;
  padding: 1.5rem;
  font-family: "Montserrat", sans-serif;

  strong {
    display: block;
    font-size: 1.0625rem;
    color: ${FB_COLORS.blue};
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.90625rem;
    line-height: 1.55;
    color: ${FB_COLORS.bodyText};
    margin: 0 0 1rem 0;
  }
`;

const ResetBtn = styled.button`
  background: transparent;
  border: 1px solid ${FB_COLORS.blue};
  color: ${FB_COLORS.blue};
  border-radius: 0.375rem;
  padding: 0.5rem 1rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
`;

export default VolunteerPage;
