import { connection } from "next/server";
import Hero from "../components/Hero";
import TopNav from "../components/TopNav";
import WelcomeSection from "../components/WelcomeSection";
import FeaturedEvents from "../components/FeaturedEvents";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import MusicPlayer from "../components/MusicPlayer";
import LatestVideo from "../components/LatestVideo";
import Loader from "../components/Loader";
import FAQ from "../components/FAQ";

export default async function Home() {
  await connection();

  const apiUrl = process.env.API_URL || "http://localhost:4000";

  let galleryImages = [];
  let testimonials = [];

  try {
    const response = await fetch(`${apiUrl}/gallery`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Could not load gallery");
    }

    const data = await response.json();

    galleryImages = data.map((image) => ({
      id: image.id,
      src: new URL(image.asset.url, apiUrl).href,
      alt: image.asset.alt,
      description: image.description,
    }));
  } catch (error) {
    console.error("Gallery:", error);
  }

  try {
    const response = await fetch(`${apiUrl}/testimonials`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Could not load testimonials");
    }

    const data = await response.json();

    testimonials = data.map((item) => ({
      id: item.id,
      name: item.name,
      content: item.content,
      facebook: item.facebook,
      twitter: item.twitter,
      src:
        item.id === 1
          ? "/assets/content-img/testimonial_3.jpg"
          : item.id === 3
            ? "/assets/content-img/testimonial_1.jpg"
            : new URL(item.asset.url, apiUrl).href,
      alt: item.asset.alt,
    }));
  } catch (error) {
    console.error("Testimonials:", error);
  }

  return (
    <>
      <Loader />

      <Hero />

      <TopNav />

      <main>
        <WelcomeSection />

        <FeaturedEvents />

        <Gallery images={galleryImages} />

        <section className="bg-black px-6 py-20 text-white">
          <div className="mx-auto max-w-6xl">
            <MusicPlayer />

            <LatestVideo />
          </div>
        </section>

        <Testimonials testimonials={testimonials} />

        <Newsletter />

        <FAQ />
      </main>
    </>
  );
}
