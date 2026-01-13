function Footer({ children, ...props }) {
  return (
    <footer {...props}>
      <div className="container max-w-6xl py-10 mx-auto px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between md:items-start">
          {children}
        </div>
      </div>
    </footer>
  );
}
export default Footer;
