export default function HomePage() {
  return (
    <section className="text-center py-20">
      <h2 className="text-5xl font-extrabold mb-6 text-indigo-700 drop-shadow-lg">
        Welcome to My Portfolio
      </h2>
      <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
        Explore my creative journey through modern web design and clean UI.
      </p>
      <div className="relative inline-block group">
        <img
          src="khurram.jpg"
          alt="Portfolio"
          className="mx-auto rounded-3xl shadow-2xl border-4 border-white group-hover:scale-105 transition-transform duration-500"width={100}height={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center text-white text-3xl font-bold">
          🚀 Creative Work
        </div>
      </div>
    </section>
  );
}
