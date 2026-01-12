import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./assets/images/logo.svg";
import interative from "./assets/images/desktop/image-interactive.jpg";
import deepEarthMobile from "./assets/images/mobile/image-deep-earth.jpg";
import deepEarthDesktop from "./assets/images/desktop/image-deep-earth.jpg";
import nightArcadeMobile from "./assets/images/mobile/image-night-arcade.jpg";
import nightArcadeDesktop from "./assets/images/desktop/image-night-arcade.jpg";
import soccerTeamMobile from "./assets/images/mobile/image-soccer-team.jpg";
import soccerTeamDesktop from "./assets/images/desktop/image-soccer-team.jpg";
import gridMobile from "./assets/images/mobile/image-grid.jpg";
import gridDesktop from "./assets/images/desktop/image-grid.jpg";
import fromAboveMobile from "./assets/images/mobile/image-from-above.jpg";
import fromAboveDesktop from "./assets/images/desktop/image-from-above.jpg";
import pocketBorealisMobile from "./assets/images/mobile/image-pocket-borealis.jpg";
import pocketBorealisDesktop from "./assets/images/desktop/image-pocket-borealis.jpg";
import curiosityMobile from "./assets/images/mobile/image-curiosity.jpg";
import curiosityDesktop from "./assets/images/desktop/image-curiosity.jpg";
import fisheyeMobile from "./assets/images/mobile/image-fisheye.jpg";
import fisheyeDesktop from "./assets/images/desktop/image-fisheye.jpg";
import FacebookIcon from "./assets/images/icon-facebook.svg";
import TwitterIcon from "./assets/images/icon-twitter.svg";
import PinterestIcon from "./assets/images/icon-pinterest.svg";
import InstagramIcon from "./assets/images/icon-instagram.svg";

const mainNavLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Events", href: "#" },
  { label: "Products", href: "#" },
  { label: "Support", href: "#" },
];

const creations = [
  {
    id: 1,
    title: "Deep Earth",
    mobileImage: deepEarthMobile,
    desktopImage: deepEarthDesktop,
    alt: "Aerial view of deep earth terrain",
  },
  {
    id: 2,
    title: "Night Arcade",
    mobileImage: nightArcadeMobile,
    desktopImage: nightArcadeDesktop,
    alt: "Night arcade gaming experience",
  },
  {
    id: 3,
    title: "Soccer Team VR",
    mobileImage: soccerTeamMobile,
    desktopImage: soccerTeamDesktop,
    alt: "Soccer team VR experience",
  },
  {
    id: 4,
    title: "The Grid",
    mobileImage: gridMobile,
    desktopImage: gridDesktop,
    alt: "The Grid VR experience",
  },
  {
    id: 5,
    title: "From Up Above VR",
    mobileImage: fromAboveMobile,
    desktopImage: fromAboveDesktop,
    alt: "Aerial view from above VR experience",
  },
  {
    id: 6,
    title: "Pocket Borealis",
    mobileImage: pocketBorealisMobile,
    desktopImage: pocketBorealisDesktop,
    alt: "Pocket Borealis aurora experience",
  },
  {
    id: 7,
    title: "The Curiosity",
    mobileImage: curiosityMobile,
    desktopImage: curiosityDesktop,
    alt: "The Curiosity rover experience",
  },
  {
    id: 8,
    title: "Make It Fisheye",
    mobileImage: fisheyeMobile,
    desktopImage: fisheyeDesktop,
    alt: "Fisheye lens VR experience",
  },
];

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Events", href: "#" },
  { label: "Products", href: "#" },
  { label: "Support", href: "#" },
];

const socialLinks = [
  { name: "Facebook", icon: FacebookIcon, href: "#" },
  { name: "Twitter", icon: TwitterIcon, href: "#" },
  { name: "Pinterest", icon: PinterestIcon, href: "#" },
  { name: "Instagram", icon: InstagramIcon, href: "#" },
];

function CreationsCard({ title, mobileImage, desktopImage, alt }) {
  return (
    <article className="group relative overflow-hidden cursor-pointer">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopImage} />
        <img
          src={mobileImage}
          alt={alt}
          className="w-full transition-transform duration-200 md:group-hover:scale-110"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
      <h3 className="absolute bottom-6 left-6 text-2xl text-white uppercase">
        {title}
      </h3>
    </article>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Hamburger container variants
  const hamburgerContainerVariants = {
    closed: { rotate: 0 },
    open: { rotate: 90, x: -2 },
  };

  // Hamburger line variants
  const hamburgerTopVariants = {
    closed: { rotate: 0, y: 4 },
    open: { rotate: 45, y: 8 },
  };

  const hamburgerMiddleVariants = {
    closed: { opacity: 1, y: 11 },
    open: { opacity: 0, y: 9 },
  };

  const hamburgerBottomVariants = {
    closed: { rotate: 0, y: 18 },
    open: { rotate: -45, y: 8 },
  };

  // Mobile menu variants
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: "100%",
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
      {/* Header */}
      <header id="hero" className="relative">
        <div className="container max-w-6xl mx-auto px-6 py-12">
          {/* MainNavigation */}
          <nav className="flex justify-between font-bold text-white">
            {/* Logo */}
            <img src={logo} alt="Company Logo" />
            {/* DesktopMenu */}
            <ul className="hidden font-alata md:flex md:gap-8">
              {mainNavLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:border-b hover:border-blue-50 pb-1 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            {/* MobileMenuButton */}
            <button
              onClick={toggleMenu}
              type="button"
              className={`z-50 w-8 h-8 md:hidden focus:outline-none focus:ring-2 focus:ring-white flex items-center justify-center ${
                isMenuOpen ? "fixed top-12 right-6" : "relative"
              }`}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <motion.div
                className="w-6 h-6 relative"
                variants={hamburgerContainerVariants}
                animate={isMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.25 }}
              >
                <motion.span
                  className="absolute w-6 h-0.5 bg-white left-0 top-0"
                  variants={hamburgerTopVariants}
                  animate={isMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.5 }}
                />
                <motion.span
                  className="absolute w-6 h-0.5 bg-white left-0 top-0"
                  variants={hamburgerMiddleVariants}
                  animate={isMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.5 }}
                />
                <motion.span
                  className="absolute w-6 h-0.5 bg-white left-0 top-0"
                  variants={hamburgerBottomVariants}
                  animate={isMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </button>
          </nav>
          {/* HeroHeading */}
          <h1 className="max-w-lg mt-32 mb-32 p-4 font-sans text-4xl text-white uppercase border-2 md:p-10 md:mt-32 md:mb-32 md:text-6xl">
            Impressive Experiences That Deliver
          </h1>
        </div>
        {/* MobileMenu  */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-menu"
              className="fixed inset-0 z-40 bg-black pt-40 md:hidden"
              aria-label="Mobile navigation"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <ul className="flex flex-col gap-3 pl-12 text-lg text-white uppercase">
                {mainNavLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={link.href}
                      className="hover:text-pink-500 transition-colors"
                      onClick={toggleMenu}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      {/* FeatureSection */}
      <section id="feature" className="py-32">
        <div className="container relative max-w-6xl mx-auto px-6 md:px-0">
          {/* FeatureImage */}
          <img
            src={interative}
            alt="Person wearing VR headset experiencing interactive virtual reality"
            className="w-full"
          />
          {/* FeatureContent */}
          <div className="bg-white text-center mt-12 p-6 md:absolute md:right-0 md:bottom-0 md:max-w-lg md:py-20 md:pl-20 md:pr-6 md:text-left md:mt-0">
            <h2 className="mb-6 font-sans text-4xl uppercase md:text-5xl">
              The leader in interactive VR
            </h2>
            <p className="text-gray-700 max-w-md mx-auto md:mx-0">
              Founded in 2011, Loopstudios has been producing world-class
              virtual reality projects for some of the best companies around the
              globe. Our award-winning creations have transformed businesses
              through digital experiences that bind to their brand.
            </p>
          </div>
        </div>
      </section>

      {/* CreationsSection */}
      <section id="creations" className="py-32">
        <div className="container max-w-6xl mx-auto px-6">
          {/* SectionHeader */}
          <div className="flex flex-col items-center gap-6 mb-12 md:flex-row md:justify-between md:mb-20">
            <h2 className="text-4xl text-center uppercase md:text-left md:text-5xl">
              Our Creations
            </h2>
            <button
              className="hidden btn md:block"
              aria-label="View all creations"
            >
              See All
            </button>
          </div>
          {/* CreationsGrid */}
          <div className="grid gap-6 md:grid-cols-4 md:gap-8">
            {creations.map((creation) => (
              <CreationsCard
                key={creation.id}
                title={creation.title}
                mobileImage={creation.mobileImage}
                desktopImage={creation.desktopImage}
                alt={creation.alt}
              />
            ))}
          </div>
          {/* MobileButton */}
          <div className="mt-10 md:hidden">
            <button className="btn w-full" aria-label="View all creations">
              See All
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black">
        <div className="container max-w-6xl py-10 mx-auto px-6">
          <div className="flex flex-col gap-8 md:flex-row md:justify-between md:items-start">
            {/* FooterBrand */}
            <div className="flex flex-col items-center gap-8 md:items-start md:gap-6">
              {/* Logo */}
              <img src={logo} alt="Loopstudios" className="h-8" />
              {/* FooterNav */}
              <nav aria-label="Footer navigation">
                <ul className="flex flex-col items-center gap-4 font-bold text-white md:flex-row md:gap-6">
                  {footerLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="hover:border-b hover:border-blue-50 pb-1 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* FooterSocial */}
            <div className="flex flex-col items-center gap-4 md:items-end">
              {/* SocialLinks */}
              <nav aria-label="Social media">
                <ul className="flex gap-4">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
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
                    </li>
                  ))}
                </ul>
              </nav>
              {/* Copyright */}
              <p className="text-gray-500 font-bold text-sm">
                © 2024 Loopstudios. All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
