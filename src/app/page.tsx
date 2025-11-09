import React from "react";
import FontList from "@/components/List";
import { Metadata } from "next";

const fetchFonts = async (page: number) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/families?page=${page}`,
    {
      method: "GET",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch font families");
  }

  return res.json();
};
interface PageProps {
  searchParams: { page?: string };
}

// Dynamic metadata for Home page
export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const pageNumber = params.page || "1";

  return {
    title: `Home - Page ${pageNumber}`,
    description: "Preview of different fonts",
  };
}
const HomePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page } = await searchParams;
  const { families: fonts } = await fetchFonts(
    page ? Number.parseInt(page, 10) : 1
  );
  return <FontList fonts={fonts} />;
};

export default HomePage;
