import BookmarkIcon from "@mui/icons-material/Bookmark";
import Facebook from "../assets/images/icon-facebook.svg"
import Twitter from "../assets/images/icon-twitter.svg"


const links = ["Features", "Pricing", "Contact"];
const socials = ["Facebook", "Twitter"]
function Footer() {
  return (
    <>
      <section className="sm:px-32 px-10 sm:py-5 py-15 bg-(--neutral-blue)">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex flex-col sm:flex-row items-center gap-10">
              <div className="flex items-center gap-2">
                <BookmarkIcon className="text-white bg-(--primary-blue) rounded-full p-1" />
                <h4 className="text-white uppercase sm:text-lg text-3xl font-bold">Bookmark</h4>
              </div>
              <ul className="flex flex-col sm:flex-row py-5 sm:py-0 items-center gap-10">
                {links.map((link) => (
                  <li key={link} className="mx-3">
                    <a
                      href="#"
                      className="text-white uppercase sm:text-xs text-2xl font-bold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center">
              {socials.map((social) => (
                <a key={social} href="#" className="mx-3">
                  <img
                    src={social === "Facebook" ? Facebook : Twitter}
                    alt={social}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
