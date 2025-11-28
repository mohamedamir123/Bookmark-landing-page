import HeroImg from "../assets/images/illustration-hero.svg";

interface Hero1Props {
  heading: string;
  description: string;
  buttons?: {
    primary?: {
      text: string;

    };
    secondary?: {
      text: string;
    };
  };
  image: {
    src: string;
    alt: string;
  };
}

const data: Hero1Props = {
  heading: "A Simple Bookmark Manager",
  description:
    "A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.",
  buttons: {
    primary: {
      text: "Get it on Chrome",
    },
    secondary: {
      text: "View on GitHub",
    },
  },
  image: {
    src: HeroImg,
    alt: "Hero section demo image showing interface components",
  },
};


const Hero = () => {
  return (
    <section className="sm:py-20 py-10 sm:px-30 px-10">
      <div className="container">
        <div className="grid items-center sm:gap-8 gap-20 lg:grid-cols-2">
          <div className="flex sm:order-1 order-2 flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="my-6 text-pretty text-4xl font-bold lg:text-6xl">
              {data.heading}
            </h1>
            <p className="text-black/50 mb-8 max-w-xl lg:text-xl">
              {data.description}
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              {data.buttons?.primary && (
                <button className="w-full bg-(--primary-blue) text-white px-3 py-2 rounded-md sm:w-auto shadow-xl cursor-pointer">
                  {data.buttons.primary.text}
                </button>
              )}
              {data.buttons?.secondary && (
                <button className="w-full bg-(--neutral-grey) text-black font-medium px-3 py-2 rounded-md sm:w-auto shadow-xl cursor-pointer">
                  {data.buttons.secondary.text}
                </button>
              )}
            </div>
          </div>
          <div className="sm:order-2 order-1">
            <div className="bg-(--primary-blue) absolute sm:top-[45%] top-[32%] sm:left-[60.21%] left-[27%] rounded-l-full z-[-1] sm:h-[300px] h-[200px] sm:w-[663px] w-[303px] "></div>
            <img
              src={data.image.src}
              alt={data.image.alt}
              className="w-full rounded-md object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero ;
