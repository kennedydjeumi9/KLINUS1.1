export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

export const posts: Post[] = [
  {
    slug: "protect-client-data",
    title: "Protect Client Data: 7 Essentials for Law Firms",
    date: "2025-10-28",
    summary:
      "From phishing to lost laptops—here are the baseline controls every practice needs to stay compliant and secure.",
  },
];
