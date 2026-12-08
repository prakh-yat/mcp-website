import { JaClientPage, clientMeta } from "@/components/jp/client-page";
export const metadata = clientMeta("claude-desktop");
export default function Page() {
  return <JaClientPage slug="claude-desktop" />;
}
