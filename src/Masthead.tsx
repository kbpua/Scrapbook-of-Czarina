import { content } from './content/content';
export default function Masthead() {
  return content.masthead || content.edition ? (
    <header className="mast">
      {content.masthead && <b>♡ &nbsp; {content.masthead}</b>}
      {content.edition && <span>{content.edition}</span>}
    </header>
  ) : null;
}
