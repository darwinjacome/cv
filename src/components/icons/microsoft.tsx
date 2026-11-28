import Image from "next/image";

// Publisher logo: https://www.nuget.org/profiles/Microsoft/avatar?imageSize=64
export function MicrosoftOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/microsoft.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
