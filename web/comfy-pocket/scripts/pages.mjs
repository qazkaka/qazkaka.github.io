export const homePages = ["index.html", "ja/index.html"];
export const helpPages = ["", "ja/"].flatMap((prefix) =>
  ["support.html", "PrivacyPolicy.html"].map((name) => prefix + name),
);
