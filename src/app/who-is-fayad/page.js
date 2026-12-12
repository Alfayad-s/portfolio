import IdentityPage from "@/components/identity/identity-page";
import { getIdentityPage } from "@/data/identity";
import { getIdentityMetadata } from "@/lib/identity-seo";

const page = getIdentityPage("who-is-fayad");

export const metadata = getIdentityMetadata(page);

export default function WhoIsFayadPage() {
  return <IdentityPage page={page} />;
}
