function HeroHeading({ children }) {
  return (
    <h1 className="max-w-lg mt-32 mb-32 p-4 font-sans text-4xl text-white uppercase border-2 md:p-10 md:mt-32 md:mb-32 md:text-6xl">
      {children}
    </h1>
  );
}
export default HeroHeading;
