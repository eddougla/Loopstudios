function Link({ children, ...props }) {
  return (
    <li {...props}>
      {children}
    </li>
  );
}
export default Link;
