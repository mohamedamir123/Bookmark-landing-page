import { Typography } from "@mui/material";
import FAQOptions from "./FAQOptions";

function FAQ() {
  return (
    <>
      <section className="sm:py-20 py-10 sm:px-30 px-10">
        <div className="container">
          <div className="text-center lg:w-[500px] sm:w-[400px] m-auto">
            <Typography variant="h4" className="font-semibold! mb-5!">
              Frequently Asked Questions{" "}
            </Typography>
            <Typography
              variant="subtitle1"
              className="mb-5! text-black/50! font-semibold!"
            >
              Here are some of our FAQs. If you have any other questions you’d
              like answered please feel free to email us.
            </Typography>
            <div className="py-10">
              <FAQOptions />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FAQ