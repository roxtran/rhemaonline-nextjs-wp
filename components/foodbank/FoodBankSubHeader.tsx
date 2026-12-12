import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";
import paths from "paths";
import { Eyebrow, FB_COLORS, Inner } from "./styles";

interface FoodBankSubHeaderProps {
  breadcrumb?: string;
}

const FoodBankSubHeader = ({ breadcrumb = "Home" }: FoodBankSubHeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <SubHeaderWrapper>
      <SubBar>
        <SubBarInner>
          <BrandBreadcrumb>
            <Link href={paths.rhemaFoodBank} passHref legacyBehavior>
              <a onClick={closeMenu}>
                <strong>RHEMA FOOD BANK</strong>
              </a>
            </Link>
            <span>/ {breadcrumb}</span>
          </BrandBreadcrumb>

          <Controls>
            <Link href={paths.rhemaFoodBankGetHelp} passHref legacyBehavior>
              <OutlinedBtn onClick={closeMenu}>Get Help</OutlinedBtn>
            </Link>
            <Link href={paths.rhemaFoodBankDonate} passHref legacyBehavior>
              <DonateBtn onClick={closeMenu}>Donate</DonateBtn>
            </Link>
            <MenuToggleBtn
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle Rhema Food Bank menu"
            >
              {menuOpen ? (
                <>
                  <span aria-hidden="true">&#10005;</span> Close
                </>
              ) : (
                <>
                  <span aria-hidden="true">&#9776;</span> Menu
                </>
              )}
            </MenuToggleBtn>
          </Controls>
        </SubBarInner>
      </SubBar>

      {menuOpen && (
        <MegaMenu>
          <Inner>
            <MegaGrid>
              <MenuCol>
                <Eyebrow>GET HELP</Eyebrow>
                <MenuList>
                  <li>
                    <Link href={paths.rhemaFoodBankGetHelp} passHref legacyBehavior>
                      <a className="primary-link" onClick={closeMenu}>
                        Visit the food bank
                      </a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBankGetHelp}#hampers`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Holiday grocery bags</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBankGetHelp}#clothing`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Clothing support</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBankGetHelp}#first-visit`} passHref legacyBehavior>
                      <a onClick={closeMenu}>What to expect</a>
                    </Link>
                  </li>
                </MenuList>
              </MenuCol>

              <MenuCol>
                <Eyebrow>ABOUT US</Eyebrow>
                <MenuList>
                  <li>
                    <Link href={paths.rhemaFoodBankImpact} passHref legacyBehavior>
                      <a className="primary-link" onClick={closeMenu}>
                        Our impact
                      </a>
                    </Link>
                  </li>
                  <li>
                    <Link href={paths.rhemaFoodBankStory} passHref legacyBehavior>
                      <a onClick={closeMenu}>Our story &amp; gallery</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBank}#partners`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Our partners</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBank}#market-hub`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Community Market Hub</a>
                    </Link>
                  </li>
                </MenuList>
              </MenuCol>

              <MenuCol>
                <Eyebrow>GET INVOLVED</Eyebrow>
                <MenuList>
                  <li>
                    <Link href={paths.rhemaFoodBankDonate} passHref legacyBehavior>
                      <a className="primary-link" onClick={closeMenu}>
                        Donate
                      </a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBank}#get-involved`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Volunteer</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBank}#get-involved`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Partner with us</a>
                    </Link>
                  </li>
                  <li>
                    <Link href={`${paths.rhemaFoodBankDonate}#food`} passHref legacyBehavior>
                      <a onClick={closeMenu}>Donate food or clothing</a>
                    </Link>
                  </li>
                </MenuList>
              </MenuCol>

              <FeatureCard>
                <Eyebrow $color="rgba(255, 255, 255, 0.78)">WHAT&apos;S NEXT</Eyebrow>
                <h3>From 154 families a week to 1,200 households: the Community Market Hub</h3>
                <Link href={`${paths.rhemaFoodBank}#market-hub`} passHref legacyBehavior>
                  <a onClick={closeMenu}>See the vision &rarr;</a>
                </Link>
              </FeatureCard>
            </MegaGrid>
          </Inner>
        </MegaMenu>
      )}
    </SubHeaderWrapper>
  );
};

const SubHeaderWrapper = styled.div`
  position: relative;
  width: 100%;
  z-index: 2;
`;

const SubBar = styled.div`
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
`;

const SubBarInner = styled(Inner)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 3.75rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  flex-wrap: wrap;
`;

const BrandBreadcrumb = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.9375rem;

  a {
    text-decoration: none;
    color: #ffffff;

    &:hover {
      color: rgba(255, 255, 255, 0.9);
    }
  }

  strong {
    font-weight: 800;
    letter-spacing: 0.04em;
    color: #ffffff;
  }

  span {
    font-weight: 400;
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.82);
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

const baseBtn = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: "Montserrat", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.45rem 1rem;
  border-radius: 0.375rem;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
`;

const OutlinedBtn = styled.a`
  ${baseBtn}
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.55);

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }
`;

const DonateBtn = styled.a`
  ${baseBtn}
  background: ${FB_COLORS.violet};
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);

  &:hover {
    background: #533a70;
    color: #ffffff;
  }
`;

const MenuToggleBtn = styled.button`
  ${baseBtn}
  background: #ffffff;
  color: ${FB_COLORS.blue};
  border: 1px solid #ffffff;

  &:hover {
    background: #f3f6fa;
    color: ${FB_COLORS.blueDark};
  }
`;

const MegaMenu = styled.div`
  background-color: #ffffff;
  border-bottom: 1px solid ${FB_COLORS.borderGrey};
  box-shadow: 0 1rem 2.25rem rgba(11, 37, 69, 0.12);
  padding: 2rem 0;
`;

const MegaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const MenuCol = styled.div``;

const MenuList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  li a {
    font-family: "Montserrat", sans-serif;
    font-size: 0.9375rem;
    font-weight: 500;
    color: ${FB_COLORS.bodyText};
    text-decoration: none;

    &.primary-link {
      font-weight: 700;
      color: ${FB_COLORS.headingDark};
    }

    &:hover {
      color: ${FB_COLORS.blue};
      text-decoration: underline;
    }
  }
`;

const FeatureCard = styled.div`
  background-color: ${FB_COLORS.blue};
  color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.5rem;

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.0625rem;
    font-weight: 800;
    line-height: 1.35;
    color: #ffffff;
    padding: 0;
    margin: 0 0 1rem 0;
  }

  a {
    font-family: "Montserrat", sans-serif;
    font-size: 0.875rem;
    font-weight: 700;
    color: #ffffff;
    text-decoration: underline;
    text-underline-offset: 0.25rem;

    &:hover {
      color: rgba(255, 255, 255, 0.85);
    }
  }
`;

export default FoodBankSubHeader;
