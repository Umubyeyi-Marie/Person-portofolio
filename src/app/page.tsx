import Image from "next/image";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-gray-900 w-full px-6 sm:px-10 md:px-16 lg:px-24 py-12 md:py-20 text-center"
    >
      {/* Image Section */}
      <div className="flex items-center justify-center mb-8 sm:mb-10">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-yellow-300 shadow-lg hover:scale-105 transition-transform duration-500">
          <Image
            src="/me.jpg"
            alt="Umubyeyi Marie Bienvenue"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Text Section */}
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-yellow-300 mb-4">
          Hi,
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-200 mb-6 leading-relaxed">
          I am{" "}
          <span className="text-yellow-300 font-semibold">
            Umubyeyi Marie Bienvenue
          </span>
          , a creative frontend developer crafting stunning, functional web
          experiences with modern technologies. I am passionate about translating
          ideas into user-friendly interfaces that leave a lasting impression.
        </p>
        <a
          href="/about"
          className="inline-block bg-green-500 text-white py-3 px-8 rounded-full font-medium hover:bg-green-600 transition-all duration-300 shadow hover:shadow-lg"
        >
          More About Me
        </a>
      </div>
    </section>
  );
}
