import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-brown">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-brand-burgundy">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex h-12 items-center rounded-full bg-brand-burgundy px-7 text-[15px] font-semibold text-brand-gold hover:bg-brand-burgundy-dark"
      >
        Browse products
      </Link>
    </div>
  );
}
