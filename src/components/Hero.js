import Link from "next/link";

export default function Hero() {
  const heroImages = [
    "/assets/bg/header_bg_1.jpg",
    "/assets/bg/header_bg_2.jpg",
  ];

  const randomIndex = Math.floor(Math.random() * heroImages.length);
  const selectedImage = heroImages[randomIndex];

  return (
    <section
      className="flex items-center justify-center bg-black bg-cover bg-center"
      style={{
        backgroundImage: `url('${selectedImage}')`,
        minHeight: "calc(100svh - 6rem)",
      }}
    >
      <div className="text-center">
        <img
          src="/assets/icon/Logo.svg"
          alt="Night Club"
          className="hero-logo mx-auto w-144"
        />

        <img
          src="/assets/bottom_line2.png"
          alt=""
          className="hero-line mx-auto mt-2 w-120"
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/events"
            className="border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-black"
          >
            VIEW EVENTS
          </Link>

          <Link href="/booking" className="cta-button">
            BOOK TABLE
          </Link>
        </div>
      </div>
    </section>
  );
}
