import ChromeLogo from "../assets/images/logo-chrome.svg"
import FireFoxLogo from "../assets/images/logo-firefox.svg"
import OperaLogo from "../assets/images/logo-opera.svg"
import ImgBorder from "../assets/images/bg-dots.svg"

interface Extensions {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  buttonPrimary: {
    text: string;
  };
}
const extensions: Extensions[] = [
  {
    title: "Add to Chrome",
    description: "Minimum version 62",
    imageSrc: ChromeLogo,
    imageAlt: "ChromeLogo",
    buttonPrimary: {
      text: "Add & Install Extension",
    },
  },
  {
    title: "Add to Firefox",
    description: "Minimum version 55",
    imageSrc: FireFoxLogo,
    imageAlt: "FireFoxLogo",
    buttonPrimary: {
      text: "Add & Install Extension",
    },
  },
  {
    title: "Add to Opera",
    description: "Minimum version 46",
    imageSrc: OperaLogo,
    imageAlt: "OperaLogo",
    buttonPrimary: {
      text: "Add & Install Extension",
    },
  },
];

function ExtensionsCard() {
  return (
    <>
      <div className="flex justify-center items-center sm:flex-row flex-col sm:w-auto gap-10">
          {extensions.map((extension, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-5 py-7 w-[300px] sm:w-auto text-center shadow-md rounded-lg"
            >
              <img
                src={extension.imageSrc}
                alt={extension.imageAlt}
                className="w-16 h-16"
              />
              <h3 className="text-balance text-2xl font-semibold">
                {extension.title}
              </h3>
              {extension.description && (
                <p className="text-black/50">{extension.description}</p>
              )}
              <img
                src={ImgBorder}
                alt="ImgBorder"
                className="w-full object-contain"
              />
              <button className="bg-(--primary-blue) text-white px-4 py-2 rounded-sm cursor-pointer">
                {extension.buttonPrimary.text}
              </button>
            </div>
          ))}
      </div>
    </>
  );
}

export default ExtensionsCard;
