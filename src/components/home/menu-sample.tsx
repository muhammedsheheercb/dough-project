import type { MenuSample as MenuSampleData } from "@/content/home";

export function MenuSample({ title, href, total, items }: MenuSampleData) {
  return (
    <div className="mt-9">
      <p className="v3-label text-[#f0b48a]">{title}</p>
      <ul className="v3-list mt-3">
        {items.map(({ name, price }) => (
          <li key={name}>
            <span className="v3-display text-[1.2rem]">{name}</span>
            <span className="v3-label v3-price tabular-nums">{price}</span>
          </li>
        ))}
      </ul>
      <a className="v3-link mt-5" href={href}>
        {`All ${total} on the menu`} <span aria-hidden>→</span>
      </a>
    </div>
  );
}
