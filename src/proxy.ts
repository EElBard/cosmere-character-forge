import { NextRequest, NextResponse } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';
import { isClerkServerEnabled } from '@/lib/clerkConfig';

const clerkHandler = clerkMiddleware();

// Auth is NEVER required — all pages work fully when unsigned in.
// When Clerk env vars are configured, clerkMiddleware attaches optional auth context;
// when unset, requests pass straight through with zero overhead or errors.
export default function proxy(request: NextRequest) {
  if (!isClerkServerEnabled()) {
    return NextResponse.next();
  }
  return clerkHandler(request, {} as never);
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
