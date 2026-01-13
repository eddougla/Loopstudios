function FooterNavigation({ id, label, children, ...props }) {
  return (
    <nav id={id} aria-label={label} {...props}>
      <ul className="flex flex-col items-center gap-4 font-bold text-white md:flex-row md:gap-6">
        {children}
      </ul>
    </nav>
  );
}
export default FooterNavigation;
