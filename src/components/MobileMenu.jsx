import { motion } from "framer-motion";

function MobileMenu({ id, children }) {
  // Mobile menu variants
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: "100%",
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.nav
      id={id}
      className="fixed inset-0 z-40 bg-black pt-40 md:hidden"
      aria-label="Mobile navigation"
      variants={mobileMenuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <ul className="flex flex-col gap-3 pl-12 text-lg text-white uppercase">
        {children}
      </ul>
    </motion.nav>
  );
}
export default MobileMenu;
