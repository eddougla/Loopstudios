function Button({ type, label, children, ...props }) {
  return (
    <button
      type={type}
      className="hidden btn md:block"
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  );
}
export default Button;
