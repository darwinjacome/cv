import Image from "next/image";

type IconProps = { size?: number | string };

function ToolLogo({ src, size = 22 }: IconProps & { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}

// Claude's mark: https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/cd02a42d9-Vq_H3mgS.svg
export function ClaudeOriginal(props: IconProps) {
  return <ToolLogo {...props} src="/claude.svg" />;
}

// OpenAI mark used on the Codex site: https://openai.com/favicon.svg
export function CodexOriginal(props: IconProps) {
  return <ToolLogo {...props} src="/codex.svg" />;
}

// Cursor's icon: https://cursor.com/marketing-static/favicon-light.svg
export function CursorOriginal(props: IconProps) {
  return <ToolLogo {...props} src="/cursor.svg" />;
}
