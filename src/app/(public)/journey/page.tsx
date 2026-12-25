import { permanentRedirect } from "next/navigation";

/** The scroll journey now lives at /world. This route is kept so existing links keep working. */
export default function JourneyRedirect() {
  permanentRedirect("/world");
}
