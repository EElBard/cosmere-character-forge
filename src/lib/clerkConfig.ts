export function isClerkEnabled(): boolean {
  const pub = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  return Boolean(pub && pub.startsWith('pk_') && pub.length > 12);
}

export function isClerkServerEnabled(): boolean {
  const pub = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const sec = process.env.CLERK_SECRET_KEY;
  return Boolean(
    pub && pub.startsWith('pk_') && pub.length > 12 &&
    sec && sec.startsWith('sk_') && sec.length > 12
  );
}
