import { Typography } from "@mui/material";
import ExtensionsCard from "./ExtensionsCard";

function Extensions() {
  return (
    <>
      <section className="sm:py-20 py-10 sm:px-30 px-10">
        <div className="container">
          <div className="text-center lg:w-[500px] sm:w-[400px] m-auto">
            <Typography variant="h4" className="font-semibold! mb-5!">
              Download the extension
            </Typography>
            <Typography
              variant="subtitle1"
              className="mb-5! text-black/50! font-semibold!"
            >
              We’ve got more browsers in the pipeline. Please do let us know if
              you’ve got a favourite you’d like us to prioritize.
            </Typography>

            {/* card */}
          </div>
          <ExtensionsCard />
        </div>
      </section>
    </>
  );
}

export default Extensions;
