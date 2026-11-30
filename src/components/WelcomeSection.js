import HoverCard from "./HoverCard";

const welcomeCards = [
  {
    title: "Night Club",
    image: "/assets/content-img/thumb1.jpg",
    description:
      "Experience unforgettable nights with great music and atmosphere.",
  },
  {
    title: "Restaurant",
    image: "/assets/content-img/food_1.jpg",
    description: "Enjoy delicious food and a unique dining experience.",
  },
  {
    title: "Bar",
    image: "/assets/content-img/thumb2.jpg",
    description: "Discover our cocktails and enjoy an evening with friends.",
  },
];

export default function WelcomeSection() {
  return (
    <section className="bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold uppercase tracking-widest">
          Welcome in Nightclub
        </h2>

        <img src="/assets/bottom_line2.png" alt="" className="mx-auto mt-2" />

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3">
          {welcomeCards.map((item) => (
            <HoverCard
              key={item.title}
              image={item.image}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
