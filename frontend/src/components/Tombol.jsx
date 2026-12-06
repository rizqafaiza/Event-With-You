import { Link } from 'react-router-dom';

const kelasTombol =
  'inline-block rounded-full bg-mist px-5 py-2 font-button text-sm font-semibold text-ink shadow-md transition-colors hover:bg-mist-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';

export default function Tombol({ ke, href, className = '', children }) {
  const kelasLengkap = `${kelasTombol} ${className}`;

  if (ke) {
    return (
      <Link to={ke} className={kelasLengkap}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={kelasLengkap}>
      {children}
    </a>
  );
}