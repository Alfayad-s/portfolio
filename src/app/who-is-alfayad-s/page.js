import IdentityPage from "@/components/identity/identity-page";
import { getIdentityPage } from "@/data/identity";
import { getIdentityMetadata } from "@/lib/identity-seo";

const page = getIdentityPage("who-is-alfayad-s");

export const metadata = getIdentityMetadata(page);

export default function WhoIsAlfayadSPage() {
  return <IdentityPage page={page} />;
}
