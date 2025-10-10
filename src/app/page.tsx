import Image from "next/image";

export default function Home() {
  return (
     <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between bg-gray-900 w-full mx-auto px-4 py-10 md:py-16"
    >
      
      <div className="md:w-1/2 flex items-center justify-center mt-8 md:mt-0">
        <div className="w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-yellow-300 shadow-lg">
          <Image
            src="/me.jpg"
            alt="Umubyeyi Marie Bienvenue"
            width={700}
            height={700}
            className="w-full h-full object-cover"
            priority
          />
        </div>
      </div>

  
      <div className="md:w-1/2 mb-10 md:mb-0 md:p-5 md:ml-10 mr-0 md:mr-20 text-center md:text-left">
        <h2 className="text-4xl font-extrabold text-yellow-300 mb-4">Hi,</h2>
        <p className="text-2xl text-gray-200 mb-6 md:mb-4 leading-relaxed">
          I am Umubyeyi Marie Bienvenue, a creative frontend developer crafting
          stunning, functional web experiences with modern tech. As Umubyeyi, I
          am passionate about translating ideas into user-friendly interfaces
          that leave a lasting impression.
        </p>
        <a
          href="/about"
          className="inline-block bg-green-500 text-white py-3 px-6 rounded-full hover:bg-green-600 transition-colors shadow hover:shadow-lg"
        >
          More About Me
        </a>
      </div>
    </section>
  );
}