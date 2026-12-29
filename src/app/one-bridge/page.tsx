import { redirect } from "next/navigation";
import { oneBridge } from "@/data/companies";

export default function OneBridgeRedirect() {
  redirect(oneBridge.hrefLink);
}
