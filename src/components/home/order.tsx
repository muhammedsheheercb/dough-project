import { Button } from "@/components/ui/button";
import { OpenChip } from "@/components/ui/open-chip";
import { ORDER_STEPS } from "@/content/home";
import { ROUTES } from "@/lib/routes";
import { ArchImage } from "./arch-image";

export function Order() {
  return (
    <section id="order" className="v3-paper v3-order" aria-labelledby="order-h">
      <div className="v3-wrap">
        <header className="mx-auto max-w-[760px] text-center">
          <p className="v3-label v3-ruled justify-center text-[#9a3a2a]">
            Order online
          </p>
          <h2
            id="order-h"
            className="v3-display mt-4 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] text-[#1d1612]"
          >
            Hot from <em className="v3-red">the oven</em>.
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[#4d4034]">
            Pick from the full menu, order online and collect it at the counter.
            Every order goes straight to the shop.
          </p>
          <div className="mt-4 flex justify-center">
            <OpenChip className="v3-chip-light" />
          </div>
        </header>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
          <ArchImage
            src="/images/collecting"
            width={1280}
            height={853}
            sizes="(min-width: 768px) 420px, 76vw"
            alt="A customer collecting an online order at the counter"
            position="55% 45%"
            frame="light"
            className="mx-auto w-[min(76vw,420px)]"
          />
          <div className="v3-card">
            <ol className="v3-steps">
              {ORDER_STEPS.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-3">
              <Button asChild variant="red" className="w-full">
                <a href={ROUTES.order}>Start your order</a>
              </Button>
            </div>
            <p className="mt-6 text-center text-[0.85rem] text-[#6b5c49]">
              <a className="underline underline-offset-4" href={ROUTES.menu}>
                Browse the full menu
              </a>{" "}
              first, with allergens and prices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
