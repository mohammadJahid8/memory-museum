import { Link } from 'react-router-dom';
import { buttonClasses } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="container flex flex-col items-center gap-[0.6rem] py-18 text-center">
      <span className="eyebrow">Lost, apparently</span>
      <h1 className="text-[5rem] leading-none text-beige">404</h1>
      <p className="mb-4 max-w-[44ch] leading-[1.65] text-muted">
        This page is one of the things we never found. The exhibit you are looking
        for may have been moved or never existed.
      </p>
      <Link to="/" className={buttonClasses('accent')}>
        Back to the collection
      </Link>
    </div>
  );
}
