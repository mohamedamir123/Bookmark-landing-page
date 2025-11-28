import TabOneLogo from "../../assets/images/illustration-features-tab-1.svg";
interface Feature2Props {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  buttonPrimary: {
    text: string;
  };
}

const features: Feature2Props = {
  title: "Bookmark in one click",
  description:
    "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.",
  imageSrc: TabOneLogo,
  imageAlt: "placeholder hero",
  buttonPrimary: {
    text: "More Info",
  },
};

const TabOne = () => {
  return (
    <section className="py-32">
      <div className="container">
        <div className="grid items-center gap-8 md:gap-16 lg:grid-cols-2">
            <div>
                <img
                    src={features.imageSrc}
                    alt={features.imageAlt}
                    className=" w-full rounded-md object-cover"
                />
                <div className="bg-(--primary-blue) sm:block absolute top-[165%] right-[60.21%] rounded-r-full z-[-1] h-[300px] w-[663px] hidden"></div>
            </div>
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="my-6 mt-0 text-balance text-4xl font-semibold lg:text-5xl">
              {features.title}
            </h2>
            {features.description && (
              <p className="text-black/50 mb-8 max-w-xl lg:text-lg">
                {features.description}
              </p>
            )}
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <button className="bg-(--primary-blue) text-white px-4 py-2 rounded-sm cursor-pointer sm:block hidden">
                {features.buttonPrimary.text}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TabOne;
