import { ProjectExplorer } from "@/components/portfolio";
export const metadata = {
  title: "Selected Work",
  description: "Selected product-building and industry research work.",
  openGraph: {
    title: "Selected Work · Riya Shah",
    description: "Selected product-building and industry research work.",
    url: "/work",
  },
  alternates: { canonical: "/work" },
};
export default function Page() {
  return (
    <>
      <h1 className="sr-only">Selected work</h1>
      <ProjectExplorer />
    </>
  );
}
