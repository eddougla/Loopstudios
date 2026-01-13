function MainNavigation({ children, ...props }) {
  return (
    <ul className="hidden font-alata md:flex md:gap-8" {...props}>
      {children}
    </ul>
  );
}
export default MainNavigation;
