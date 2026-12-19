import { Link } from "next-view-transitions";
import { Reveal } from "@/components/motion/reveal";
import { CrownMark } from "@/components/ui/crown-mark";
import { RESTAURANT } from "@/content/restaurant";
import { ROUTES } from "@/lib/routes";
import { FooterToday } from "./footer-today";

export function SiteFooter() {
  return (
    <footer className="v3-plaster v3-footer">
      <div className="v3-wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="v3-display text-[2rem] leading-none">
            {RESTAURANT.name}
          </p>
          <p className="v3-label mt-3 text-cream/65">
            Pizza · Döner · Burgers · Sale
          </p>
        </div>
        <FooterToday />
        <nav aria-label="Footer">
          <p className="v3-label text-cream/55">Explore</p>
          <ul className="mt-2">
            <li>
              <Link className="v3-foot-link" href={ROUTES.home}>
                Home
              </Link>
            </li>
            <li>
              <a className="v3-foot-link" href={ROUTES.menu}>
                Menu
              </a>
            </li>
            <li>
              <a className="v3-foot-link" href={ROUTES.visit}>
                Visit
              </a>
            </li>
            <li>
              <a className="v3-foot-link" href={ROUTES.order}>
                Order online
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="v3-wrap mt-16 md:mt-24">
        <CrownMark className="v3-glow-mark" />
        <Reveal as="p" className="v3-glow-word" aria-hidden>
          <span>Dough</span> <span>Project</span>
        </Reveal>
        <p className="v3-glow-tag">
          Pizza <i>•</i> Döner <i>•</i> Burgers
        </p>
        <p className="mt-8 text-center text-[0.85rem] text-cream/60">
          © {new Date().getFullYear()} {RESTAURANT.name}. Allergies? Please tell
          us before you order.
        </p>
      </div>
    </footer>
  );
}
