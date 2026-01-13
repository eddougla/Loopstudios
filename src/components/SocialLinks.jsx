function SocialLinks({ id, label, children, ...props }) {
  return (
    <nav id={id} aria-label={label} {...props}>
      <ul className="flex gap-4">{children}</ul>
    </nav>
  );
}
export default SocialLinks;
