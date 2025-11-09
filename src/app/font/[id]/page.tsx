import FontPreview from "@/components/FontPreview";
import React from "react";

const getFontDetails = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/familyDetails`,
    {
      method: "GET",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch font details");
  }

  return res.json();
};
// Dynamic metadata for the page
export async function generateMetadata() {
  const fontDetails = await getFontDetails();
  const { foundry, name } = fontDetails;

  return {
    title: `${foundry.name} ${name}`,
    description: `Preview of the font ${fontDetails.name} from ${fontDetails.foundry.name}`,
  };
}
const FontPage = async () => {
  const fontDetails = await getFontDetails();

  return (
    <div>
      <FontPreview fontDetails={fontDetails} />
    </div>
  );
};

export default FontPage;
