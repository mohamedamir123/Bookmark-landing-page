import { Typography } from "@mui/material";

function StayUp() {
  return (
    <>
      <section className="sm:py-20 py-10 sm:px-30 px-10 bg-(--primary-blue)">
        <div className="container">
          <div className="flex flex-col justify-center items-center text-white sm:gap-10 gap-4">
            <Typography
              variant="h6"
              className="font-semibold! sm:text-2xl! text-sm!  tracking-widest!"
            >
              More Info 35,000+ already joined
            </Typography>
            <Typography
              variant="h3"
              className="font-semibold! sm:text-5xl! text-[25px]! text-center!"
            >
              Stay up-to-date with what <br />
              we’re doing
            </Typography>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="p-3 w-[300px] rounded-md bg-white placeholder:text-black/50 text-black"
              />
              <button className="bg-(--primary-red) text-white font-medium p-3 w-[300px] rounded-md sm:w-auto shadow-xl cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default StayUp