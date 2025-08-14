import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-[60vh] md:h-[70vh]">
      <div className="absolute inset-0">
        <Image
          src="/images/fresh-detox-hero.png"
          alt="Fresh Detox Green Smoothie"
          className="object-cover"
          width={1920}
          height={1080}
          priority
        />
      </div>
    </section>
  );
};

export default Hero;
