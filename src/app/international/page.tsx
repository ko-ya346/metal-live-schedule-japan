import type { Metadata } from "next";
import { InternationalListing } from "./InternationalListing";

export const metadata: Metadata = {
  title: "メタル来日公演・海外バンドのJapan Tour情報",
  description:
    "日本で開催される海外メタル、ハードロック、メタルコア、ハードコア系アーティストの来日公演・Japan Tour日程、会場、チケット情報を掲載しています。",
  alternates: {
    canonical: "/international",
  },
  openGraph: {
    title: "メタル来日公演・海外バンドのJapan Tour情報 | Metals Calendar",
    description:
      "日本で開催される海外メタル、ハードロック、メタルコア、ハードコア系アーティストの来日公演・Japan Tour日程を探せます。",
    url: "/international",
  },
};

export default function InternationalPage() {
  return <InternationalListing />;
}
