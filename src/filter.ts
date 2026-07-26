export function analyzeJob(description: string): string {
  const text = description.toLowerCase();

  const dutchKeywords = [
    "fluent in dutch",
    "dutch and english",
    "dutch speaking",
    "native dutch",
    "must speak dutch",
    "nederlands",
    "vloeiend nederlands",
    "profesional proficiency in dutch",
    "c1 dutch",
    "c2 dutch",
    "nederlandse taal",
  ];

  const requiresDutch = dutchKeywords.some(keyword =>
    text.includes(keyword)
  );

  return requiresDutch
    ? "🔴 Dutch Required"
    : "🟢 English OK";
}