import Image from "next/image";

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-semibold">
      <Image src="/logo.svg" alt="" width={36} height={32} unoptimized />
      Giga Assist
    </span>
  );
}