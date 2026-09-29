import { Icon, type IconName } from "./icon";

const TONES = {
  rust: "bg-rust text-rust-text [&_svg]:text-orange-glow",
  dark: "bg-dark-raised text-dark-text [&_svg]:text-orange-glow",
  gold: "bg-gold text-gold-ink",
};

const SITUATIONS: { text: string; icon: IconName; tone: keyof typeof TONES }[] = [
  {
    text: "Toutes les décisions repassent par vous, même les plus mineures.",
    icon: "clock",
    tone: "rust",
  },
  {
    text: "Le savoir de votre équipe vit dans la tête des gens, pas dans des process. Quand quelqu'un part, une partie de l'entreprise part avec lui.",
    icon: "diverge",
    tone: "dark",
  },
  {
    text: "Certains sujets n'avancent pas parce que personne n'en est clairement responsable.",
    icon: "door",
    tone: "gold",
  },
  {
    text: "Vos process tenaient à l'échelle d'une petite équipe. Ils craquent maintenant qu'elle a grandi.",
    icon: "users",
    tone: "dark",
  },
  {
    text: "Vous avez les bons outils, mais chacun les utilise à sa manière.",
    icon: "briefcase",
    tone: "rust",
  },
  {
    text: "Vous savez qu'il faut structurer. Vous n'avez simplement jamais le temps de vous y mettre.",
    icon: "hourglass",
    tone: "gold",
  },
];

export function SituationsBand() {
  return (
    <section className="mb-[60px] rounded-band bg-dark px-7 py-[52px] text-dark-text">
      <h2 className="mb-4 max-w-[22ch] font-serif text-[clamp(1.5rem,4vw,2rem)] leading-[1.25] font-medium">
        Le symptôme avant le diagnostic
      </h2>
      <p className="mb-[34px] max-w-[60ch] text-[0.98rem] leading-[1.65] text-dark-muted">
        Voici quelques signaux qu&apos;on retrouve dans la plupart des
        structures qui ont dépassé ce stade. Reconnaissez-vous certains
        d&apos;entre eux ?
      </p>

      <ul className="grid grid-cols-1 gap-4 min-[680px]:grid-cols-2">
        {SITUATIONS.map(({ text, icon, tone }) => (
          <li
            key={text}
            className={`rounded-card px-5 py-[22px] text-[0.98rem] leading-normal font-medium ${TONES[tone]}`}
          >
            <Icon name={icon} className="mb-3.5 size-[22px]" />
            {text}
          </li>
        ))}
      </ul>

      <p className="mt-[26px] max-w-[60ch] text-[0.98rem] leading-[1.65] text-dark-muted">
        Si ça vous parle, votre structure a dépassé le stade où vous pouvez
        tout gérer seul. Il vous manque quelqu&apos;un pour la structurer.
      </p>
    </section>
  );
}
