/** Official Vetifaction profiles, shared across every route.
 * Facebook's `id` is part of the official profile URL, not a tracking parameter.
 * Keep these values independent of deployment env so links never disappear.
 */
export type SocialPlatform = "Facebook" | "Instagram" | "YouTube";

type SocialLink = { label: SocialPlatform; href: string };

export const socialProfiles = {
  facebook: "https://www.facebook.com/profile.php?id=61595603895562",
  instagram: "https://www.instagram.com/vetifaction/",
} as const;

// YouTube remains opt-in until an official Vetifaction channel is supplied.
const optionalYoutube = process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim();

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: socialProfiles.facebook },
  { label: "Instagram", href: socialProfiles.instagram },
  ...(optionalYoutube?.startsWith("https://")
    ? [{ label: "YouTube" as const, href: optionalYoutube }]
    : []),
];

export const socialProfileUrls = socialLinks.map(({ href }) => href);
