// Pair the reviewed edition with its exact approved file. Re-review on replacement.
export function hasEdition(slug: string, pdf?: string | null) {
  return (
    slug === "ayede-green-jobs-policy-brief" &&
    !!pdf?.endsWith("/f5d0b9816e7b62a5965bc707d320d0d7f0c414e5.pdf")
  );
}
