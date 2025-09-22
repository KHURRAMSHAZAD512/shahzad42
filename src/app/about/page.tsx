export default function AboutPage() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold text-indigo-700 mb-6">About Me</h2>
      <div className="backdrop-blur-xl bg-white/60 shadow-xl rounded-2xl p-10 max-w-3xl mx-auto border border-indigo-200">
        <p className="text-lg text-gray-700 leading-relaxed">
          Hi, I’m <span className="font-bold text-indigo-700">Khurram</span>, a passionate web developer.  
          I specialize in <span className="text-purple-600 font-semibold">Next.js</span> &{" "}
          <span className="text-blue-600 font-semibold">TailwindCSS</span>, 
          crafting clean, elegant, and user-friendly designs.
        </p>
      </div>
    </section>
  );
}
