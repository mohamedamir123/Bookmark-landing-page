import Typography from "@mui/material/Typography";
import FeaturesTabs from "./FeaturesTabs";

function Features() {
  return (
    <>
      <section className="sm:py-20 py-10 sm:px-30 px-10">
        <div className="container">
          <div className="text-center lg:w-[500px] sm:w-[400px] m-auto">
            <Typography variant="h4" className="font-semibold! mb-5!">
              Features
            </Typography>
            <Typography
              variant="subtitle1"
              className="mb-5! text-black/50! font-semibold!"
            >
              Our aim is to make it quick and easy for you to access your
              favourite websites. Your bookmarks sync between your devices so
              you can access them on the go.
            </Typography>
          </div>

          <FeaturesTabs />
        </div>
      </section>
    </>
  );
}

export default Features;
