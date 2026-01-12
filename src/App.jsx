import Logo from "./assets/images/logo.svg";
import ImageInterative from "./assets/images/desktop/image-interactive.jpg";

const mainNavLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Events", href: "#" },
  { label: "Products", href: "#" },
  { label: "Support", href: "#" },
];

function App() {
  return (
    <>
      {/* Header */}
      <header id="hero" className="relative">
        <div className="container max-w-6xl mx-auto px-6 py-12">
          {/* MainNavigation */}
          <nav className="flex items-center justify-between font-bold text-white">
            {/* Logo */}
            <img src={Logo} alt="Company Logo" />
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
          </nav>
          {/* HeroHeading */}
          <h1 className="max-w-lg mt-32 mb-32 p-4 font-sans text-4xl text-white uppercase border-2 md:p-10 md:mt-32 md:mb-32 md:text-6xl">
            Impressive Experiences That Deliver
          </h1>
        </div>
      </header>
      {/* FeatureSection */}
      <section id="feature" className="py-32">
        <div className="container relative max-w-6xl mx-auto px-6 md:px-0">
          {/* FeatureImage */}
          <img
            src={ImageInterative}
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
    </>
  );
}

export default App;
