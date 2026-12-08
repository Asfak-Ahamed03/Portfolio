import { PROFILE, SOCIALS } from "../constants";
import { styles } from "../styles";
import { cn } from "../utils/lib";

const linkClass = "underline underline-offset-2 hover:text-white";

const Credit = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className={linkClass} href={href} target="_blank" rel="noreferrer noopener">
    {children}
  </a>
);

// Footer
const Footer = () => {
  return (
    <footer
      className={cn(
        styles.paddingX,
        "w-full py-8 bg-primary border-t border-t-secondary/5",
      )}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <p className="text-white text-md font-bold flex">
          &copy; {PROFILE.name} {new Date().getFullYear()}. All rights reserved.
        </p>

        <ul className="list-none flex flex-row gap-6 sm:gap-10">
          {SOCIALS.map((social) => (
            <li key={social.name} className="opacity-80 hover:opacity-100 transition">
              <a
                href={social.link}
                target={social.link.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                aria-label={social.name}
              >
                <img src={social.icon} alt={social.name} className="h-6 w-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Credits required by the CC BY 4.0 licence of the 3D models */}
      <p className="max-w-7xl mx-auto mt-6 text-xs text-secondary/70 leading-5">
        3D models:{" "}
        <Credit href="https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66">
          &ldquo;Gaming Desktop PC&rdquo;
        </Credit>{" "}
        by <Credit href="https://sketchfab.com/Yolala1232">Yolala1232</Credit> and{" "}
        <Credit href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70">
          &ldquo;Stylized planet&rdquo;
        </Credit>{" "}
        by <Credit href="https://sketchfab.com/cmzw">cmzw</Credit>, licensed under{" "}
        <Credit href="http://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Credit>.
      </p>
    </footer>
  );
};

export default Footer;
