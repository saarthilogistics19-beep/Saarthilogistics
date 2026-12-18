import { waLink } from '../data/content.js';
import { WhatsAppIcon } from './Icons.jsx';

// Floating "chat on WhatsApp" button, fixed to the bottom-right corner on every screen size.
export default function WhatsAppButton() {
  return (
    <a
      href={waLink()}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAARTHI LOGISTICS on WhatsApp"
    >
      <WhatsAppIcon size={30} color="#FFFFFF" />
      <span className="wa-float__label">Chat on WhatsApp</span>
    </a>
  );
}
