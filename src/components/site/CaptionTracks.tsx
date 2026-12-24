import { useLang } from "@/hooks/use-lang";

/**
 * Caption tracks for a clip: English at `src` and Spanish beside it as `<name>.es.vtt`.
 * The page's language is the one switched on.
 */
export function CaptionTracks({ src }: { src: string }) {
  const { lang } = useLang();
  return (
    <>
      <track kind="captions" src={src} srcLang="en" label="English" default={lang === "en"} />
      <track
        kind="captions"
        src={src.replace(/\.vtt$/, ".es.vtt")}
        srcLang="es"
        label="Español"
        default={lang === "es"}
      />
    </>
  );
}
