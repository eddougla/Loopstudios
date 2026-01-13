function CreationsCard({ title, mobileImage, desktopImage, alt }) {
  return (
    <article className="group relative overflow-hidden cursor-pointer">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopImage} />
        <img
          src={mobileImage}
          alt={alt}
          className="w-full transition-transform duration-200 md:group-hover:scale-110"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
      <h3 className="absolute bottom-6 left-6 text-2xl text-white uppercase">
        {title}
      </h3>
    </article>
  );
}

export default CreationsCard;
