import Logo from "./assets/images/logo.svg";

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
    </>
  );
}

export default App;
