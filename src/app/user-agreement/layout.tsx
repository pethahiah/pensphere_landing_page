import { pageMetadata } from "@/data/metadata";

// app.pensphere.ng redirects /user-agreement here. Static export can't redirect,
// so serve the same page with its canonical pointing at /useragreement/.
export const metadata = pageMetadata(
  "/useragreement",
  "User Agreement",
  "The PenSphere user agreement for employers remitting pension contributions through the platform.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
