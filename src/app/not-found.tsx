import { Link } from "next-view-transitions";
import { Button } from "@/components/ui/button";
import { CrownMark } from "@/components/ui/crown-mark";
import { ROUTES } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[760px] px-4 pb-32 pt-36 text-center md:pt-48">
      <CrownMark className="mx-auto h-20 opacity-90" />
      <h1 className="mt-6 font-display text-[clamp(2.6rem,9vw,5.5rem)] font-black uppercase leading-[0.92]">
        Page <span className="text-crimson">not found</span>
      </h1>
      <p className="mx-auto mt-5 max-w-[40ch] text-muted">
        That page isn’t on the menu. Let’s get you back.
      </p>
      <div className="mx-auto mt-8 grid max-w-sm gap-3 sm:flex sm:max-w-none sm:justify-center">
        <Button asChild variant="solid">
          <Link href={ROUTES.home}>Home</Link>
        </Button>
        <Button asChild variant="ghost">
          <a href={ROUTES.menu}>View the menu</a>
        </Button>
      </div>
    </div>
  );
}
