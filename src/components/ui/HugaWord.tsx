import { setWord } from "@/lib/hugaLetters";

/** A word in the footer's HUGA STUDIO letters. Only a drawing: give the text to screen readers next to it. */
export default function HugaWord({ text, className = "", style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const { letters, width } = setWord(text);
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 430`} className={`fill-current ${className}`} style={style}>
      {letters.map(({ x, d }) => (
        <path key={x} transform={`translate(${x})`} d={d} fillRule="evenodd" />
      ))}
    </svg>
  );
}
