import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const legacyLocationSlugs = [
  "bad-schwartau",
  "boltenhagen",
  "groemitz",
  "haffkrug",
  "luebeck",
  "neustadt-holstein",
  "niendorf",
  "ratekau",
  "scharbeutz",
  "sierksdorf",
  "stockelsdorf",
  "timmendorf",
  "travemuende",
];

function serviceRedirects(
  legacyPath: string,
  destination: string,
  locations: string[] = [],
): [string, string][] {
  const sourcePaths = [
    ...(destination === `/${legacyPath}` ? [] : [`/${legacyPath}`]),
    ...locations.map((location) => `/${legacyPath}-${location}`),
  ];
  return sourcePaths.map((source) => [source, destination]);
}

const legacyRedirects = new Map<string, string>([
  ...serviceRedirects("baureinigung", "/bauendreinigung", ["luebeck"]),
  ...serviceRedirects("bodenreinigung", "/bodenreinigung", legacyLocationSlugs),
  ...serviceRedirects("bueroreinigung", "/bueroreinigung", [
    "bad-schwartau",
    "eutin",
    "luebeck",
    "moelln",
    "ratzeburg",
    "stockelsdorf",
  ]),
  ...serviceRedirects("fensterreinigung", "/glasreinigung", [
    "bad-schwartau",
    "eutin",
    "luebeck",
    "stockelsdorf",
  ]),
  ...serviceRedirects(
    "ferienwohnung-reinigung",
    "/ferienwohnungsreinigung/ostsee",
    legacyLocationSlugs.filter((location) => location !== "bad-schwartau" && location !== "stockelsdorf"),
  ),
  ...serviceRedirects("fitnessstudio-reinigung", "/fitnessstudio-reinigung", ["luebeck"]),
  // Garden care is offered by a separate business; the closest service here is the caretaker service.
  ...serviceRedirects("gartenservice", "/hausmeisterservice", ["luebeck"]),
  ...serviceRedirects("gebaeudereinigung", "/gebaeudereinigung", ["luebeck"]),
  ...serviceRedirects("grundreinigung", "/grundreinigung", ["luebeck"]),
  ...serviceRedirects("hotelreinigung", "/hotelreinigung", ["luebeck", "travemuende"]),
  ...serviceRedirects("praxisreinigung", "/praxisreinigung", ["luebeck"]),
  ...serviceRedirects("privathaushalt-reinigung", "/privathaushalt-reinigung", ["luebeck"]),
  ...serviceRedirects("schulreinigung", "/schulreinigung", ["luebeck"]),
  ...serviceRedirects("treppenhaus-reinigung", "/treppenhausreinigung", legacyLocationSlugs),
  ...serviceRedirects("winterdienst", "/winterdienst", ["luebeck"]),
  ["/services", "/leistungen"],
  ["/unternehmen", "/ueber-uns"],
  ["/impressionen", "/#referenzen"],
  ["/faq", "/#faq"],
]);

export function proxy(request: NextRequest) {
  const destination = legacyRedirects.get(request.nextUrl.pathname);
  if (!destination) return NextResponse.next();

  return NextResponse.redirect(new URL(destination, request.url), 301);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
