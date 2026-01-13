function DesktopMenu({ id, children, ...props }) {
  return (
    <nav
      id={id}
      className="flex justify-between font-bold text-white"
      {...props}
    >
      {children}
    </nav>
  );
}
export default DesktopMenu;
