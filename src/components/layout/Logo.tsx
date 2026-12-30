import Image from "next/image";
import Link from "next/link";
import mark from "@/assets/logocrop.png";

const Logo = () => (
  <Link
    href="/"
    className="flex shrink-0 items-center gap-1.5 font-display text-2xl font-extrabold tracking-tight"
  >
    <Image src={mark} alt="" className="h-11 w-auto" />
    SkillMatch
  </Link>
);

export default Logo;
