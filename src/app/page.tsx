import { Doner } from "@/components/home/doner";
import { Hero } from "@/components/home/hero";
import { Order } from "@/components/home/order";
import { Oven } from "@/components/home/oven";
import { Shakes } from "@/components/home/shakes";
import { Story } from "@/components/home/story";
import { Visit } from "@/components/home/visit";
import { Walk } from "@/components/home/walk";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Walk />
      <Doner />
      <Oven />
      <Shakes />
      <Visit />
      <Order />
    </>
  );
}
