export default function HeroVideoSection() {
  return (

    
    <section className="w-full  flex flex-col items-center py-20">
      <div class="relative w-full  py-10 text-center">
  <h1 class="text-[150px] font-extrabold text-[#333] leading-none">
    BUILT TOGETHER
  </h1>

</div>

      {/* TEXT SECTION */}
      <div className="max-w-4xl text-center px-4 mb-16">
        <h2 className="text-[1rem] md:text-[2.5rem] font-light leading-tight text-[#1e1e1c]">
          At Tandem, we build lasting partnerships based
          on shared vision and sustainable growth. We're
          experts at development, construction and property
          management, with a track record of delivering
          successful real estate projects.
        </h2>
      </div>

      {/* VIDEO WRAPPER */}
      <div className="relative overflow-hidden rounded-lg h-[500px] w-[80%] md:w-[80%] md:h-[500px] sm:w-[90%] sm:h-[350px]">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/tandem.mp4" type="video/mp4" />
        </video>
      </div>

    </section>
  );
}
