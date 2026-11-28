import Image from "next/image";

// Official icon: https://github.com/SmartBear/soapui/blob/next/soapui-installer/src/install4j/resources/images/SoapUI-OS_48-48.png
export function SoapUiOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/soapui.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
