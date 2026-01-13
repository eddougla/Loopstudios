import Button from "./Button";

function CreationSection({ id, title, children, ...props }) {
  return (
    <section id={id} {...props}>
      <div className="container max-w-6xl mx-auto px-6">
        {/* SectionHeader */}
        <div className="flex flex-col items-center gap-6 mb-12 md:flex-row md:justify-between md:mb-20">
          <h2 className="text-4xl text-center uppercase md:text-left md:text-5xl">
            {title}
          </h2>
          <Button
            type="button"
            className="hidden btn md:block"
            label="View all creations"
          >
            See All
          </Button>
        </div>
        {children}
      </div>
    </section>
  );
}
export default CreationSection;
