import { JaClientPage, clientMeta } from "@/components/jp/client-page";
export const metadata = clientMeta("chatgpt");
export default function Page() {
  return <JaClientPage slug="chatgpt" />;
}
