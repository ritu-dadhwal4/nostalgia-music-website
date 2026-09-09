export const site = {
  name: "90's Bollywood",
  tagline: "10 songs. Endless memories.",
  /** Shown as the poster title. Devanagari for "Kirayana Shop". */
  titleHindi: "किराना दुकान",
  /** Where the station "tuned in" number starts before it drifts client-side. */
  listenersSeed: 1247,
  socials: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/results?search_query=90s+bollywood+songs",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/search/90s%20bollywood",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/explore/tags/90sbollywood/",
    },
  ],
} as const;

export type SocialLabel = (typeof site.socials)[number]["label"];
