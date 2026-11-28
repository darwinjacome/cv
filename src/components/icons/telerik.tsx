import Image from "next/image";

// Official package icon: https://api.nuget.org/v3-flatcontainer/telerik.licensing/1.12.2/icon
export function TelerikOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/telerik.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
