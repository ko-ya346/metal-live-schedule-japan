import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InternationalListing } from "../InternationalListing";
import { getInternationalTrialYear } from "../internationalYear";

type Props = { params: Promise<{ year: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const year = getInternationalTrialYear();
  return year ? [{ year }] : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  if (year !== getInternationalTrialYear()) notFound();

  return {
    title: `${year}年のメタル来日公演・海外バンドのJapan Tour情報`,
    description: `${year}年に日本で開催される海外メタル・ヘヴィ系アーティストの公演日程、会場、チケット情報を月・地域別に探せます。`,
    alternates: { canonical: `/international/${year}` },
  };
}

export default async function InternationalYearPage({ params }: Props) {
  const { year } = await params;
  if (year !== getInternationalTrialYear()) notFound();

  return <InternationalListing year={year} />;
}
