// The channels to follow, as a loose pile of stickers. Every sticker is a
// link; what it looks like is in components/stickers/Sticker.js.
// Places are [x, y, width] in % of the board: the middle of the sticker.
// ("Social stickers" in globals.css.)

import Reveal from "@/components/about/Reveal";
import { FOCUS } from "@/components/site/styles";
import Sticker from "@/components/stickers/Sticker";

const PLACES = {
  instagram: { wide: [23, 30, 18], phone: [25, 42, 40], tilt: -8 },
  youtube: { wide: [49.5, 33, 38], phone: [50, 15, 84], tilt: -4 },
  x: { wide: [76, 25, 14.5], phone: [75, 35, 30], tilt: 8 },
  telegram: { wide: [15, 75, 23.5], phone: [70, 55.5, 52], tilt: -10 },
  discord: { wide: [37.5, 78, 16.5], phone: [23, 67, 37], tilt: 6 },
  linkedin: { wide: [60, 78, 21.5], phone: [69, 77, 50], tilt: -5 },
  behance: { wide: [83.5, 68, 22], phone: [31, 91, 50], tilt: 9 },
};

export default function SocialStickers({ channels }) {
  return (
    <ul className="sticker-board relative mx-auto mt-5 max-w-[230px] md:max-w-[500px] min-[76rem]:max-w-[660px]">
      {channels.map((c, i) => {
        const { wide, phone, tilt } = PLACES[c.sticker];
        const [x, y, w] = wide;
        const [px, py, pw] = phone;
        return (
          <li key={c.title} data-hover="" style={{ "--x": `${x}%`, "--y": `${y}%`, "--w": `${w}%`, "--px": `${px}%`, "--py": `${py}%`, "--pw": `${pw}%`, "--tilt": `${tilt}deg` }}>
            <Reveal delay={i * 70}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.title}: ${c.text}`} title={c.text} className={`sticker-link block rounded-[16px] ${FOCUS}`}>
                <Sticker name={c.sticker} className="w-full" />
              </a>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
