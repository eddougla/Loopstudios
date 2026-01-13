import { useState, useCallback, lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import interactive from "./assets/images/desktop/image-interactive.jpg";

import { navLinks } from "./data/navLinks";
import { creations } from "./data/creations";
import { socialLinks } from "./data/socialLinks";

import Header from "./components/Header";
import DesktopMenu from "./components/DesktopMenu";
import Logo from "./components/Logo";
import MainNavigation from "./components/MainNavigation";
import Link from "./components/Link";
import MobileMenuButton from "./components/MobileMenuButton";
import HeroHeading from "./components/HeroHeading";
import FeatureSection from "./components/FeatureSection";
import CreationsGrid from "./components/CreationsGrid";
import CreationsCard from "./components/CreationsCard";
import Button from "./components/Button";
import NavLinkListItem from "./components/NavLinkListItem";
import MobileNavLinkList from "./components/MobileNavLinkList";
import MobileMenu from "./components/MobileMenu";
import LoadingSpinner from "./components/LoadingSpinner";
import Footer from "./components/Footer";
import FooterBrand from "./components/FooterBrand";
import FooterNavigation from "./components/FooterNavigation";
import FooterSocial from "./components/FooterSocial";
import SocialLinks from "./components/SocialLinks";
import Copyright from "./components/Copyright";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const CreationSection = lazy(() =>
  delay(2000).then(() => import("./components/CreationSection"))
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <>
      <Header id="hero" className="relative">
        <div className="container max-w-6xl mx-auto px-6 py-12">
          <DesktopMenu id="desktop-menu">
            <Logo altText="Company Logo" />
            <MainNavigation>
              {navLinks?.length > 0 && (
                <NavLinkListItem
                  links={navLinks}
                  className="hover:border-b hover:border-blue-50 pb-1 transition-colors"
                />
              )}
            </MainNavigation>
            <MobileMenuButton
              onClick={toggleMenu}
              type="button"
              isMenuOpen={isMenuOpen}
            />
          </DesktopMenu>
          <HeroHeading>Impressive Experiences That Deliver</HeroHeading>
        </div>
        <AnimatePresence>
          {isMenuOpen && navLinks?.length > 0 && (
            <MobileMenu id="mobile-menu">
              <MobileNavLinkList links={navLinks} onClick={toggleMenu} />
            </MobileMenu>
          )}
        </AnimatePresence>
      </Header>
      <FeatureSection
        id="feature"
        image={interactive}
        title="The leader in interactive VR"
        description="Founded in 2011, Loopstudios has been producing world-class virtual
            reality projects for some of the best companies around the globe.
            Our award-winning creations have transformed businesses through
            digital experiences that bind to their brand."
        className="py-32"
      />

      {creations?.length > 0 ? (
        <Suspense
          fallback={
            <LoadingSpinner className="py-32" color="border-gray-400" />
          }
        >
          <CreationSection
            id="creations"
            title="our creations"
            className="py-32"
          >
            <CreationsGrid>
              {creations.map((creation) => (
                <CreationsCard
                  key={creation.id}
                  title={creation.title}
                  mobileImage={creation.mobileImage}
                  desktopImage={creation.desktopImage}
                  alt={creation.alt}
                />
              ))}
            </CreationsGrid>
            <div className="mt-10 md:hidden">
              <Button className="btn w-full" label="View all creations">
                See All
              </Button>
            </div>
          </CreationSection>
        </Suspense>
      ) : (
        <div className="py-32 text-center text-3xl text-gray-500">
          No creations available
        </div>
      )}

      <Footer className="bg-black">
        <FooterBrand>
          <Logo altText="Company Logo" />
          <FooterNavigation id="footer-nav" label="Footer navigation">
            {navLinks?.length > 0 && (
              <NavLinkListItem
                links={navLinks}
                className="hover:border-b hover:border-blue-50 pb-1 transition-colors"
              />
            )}
          </FooterNavigation>
        </FooterBrand>
        <FooterSocial>
          <SocialLinks id="social-links" label="Social media">
            {socialLinks?.length > 0 &&
              socialLinks.map((social) => (
                <Link key={social.name}>
                  <a
                    href={social.href}
                    className="block transition-opacity hover:opacity-70"
                    aria-label={social.name}
                  >
                    <img
                      src={social.icon}
                      alt=""
                      className="h-6"
                      aria-hidden="true"
                    />
                  </a>
                </Link>
              ))}
          </SocialLinks>
          <Copyright year="2024" company="Loopstudios" />
        </FooterSocial>
      </Footer>
    </>
  );
}

export default App;
