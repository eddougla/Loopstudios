function FeatureSection({ id, image, title, description, ...props }) {
  return (
    <section id={id} {...props}>
      <div className="container relative max-w-6xl mx-auto px-6 md:px-0">
        {/* FeatureImage */}
        <img
          src={image}
          alt="Person wearing VR headset experiencing interactive virtual reality"
          className="w-full"
        />
        {/* FeatureContent */}
        <div className="bg-white text-center mt-12 p-6 md:absolute md:right-0 md:bottom-0 md:max-w-lg md:py-20 md:pl-20 md:pr-6 md:text-left md:mt-0">
          <h2 className="mb-6 font-sans text-4xl uppercase md:text-5xl">
            {title}
          </h2>
          <p className="text-gray-700 max-w-md mx-auto md:mx-0">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
export default FeatureSection;
