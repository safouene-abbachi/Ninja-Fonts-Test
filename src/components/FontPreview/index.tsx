"use client";

import React, { useState } from "react";
import { FontPreviewProps } from "./types";
import { svgDataUri } from "@/utils/svgUri";
import { twMerge } from "tailwind-merge";

const FontPreview: React.FC<FontPreviewProps> = ({ fontDetails }) => {
  const [selectedImg, setSelectedImg] = useState<"alphabet" | "pangram">(
    "pangram"
  );

  const selectedImage = fontDetails.images[selectedImg];

  const handleSelectImg = (imgType: "alphabet" | "pangram") => {
    setSelectedImg(imgType);
  };

  return (
    <div className="flex gap-8 w-full">
      {/* Main preview block */}
      <div className="bg-white flex-2 p-8 rounded-2xl flex flex-col gap-32 dark:bg-[#2C2C2E]">
        <div className="flex-1 w-full flex items-center justify-center mb-8 dark:invert">
          {/* Removed next/image since it can’t optimize dynamic base64 SVGs. */}
          <img
            src={svgDataUri(selectedImage.svg)}
            alt={`${selectedImg} sample for ${fontDetails.name}`}
            className="object-contain w-full h-full"
          />
        </div>

        {/* Image selection buttons */}
        <div className="flex gap-2">
          <button
            className={twMerge(
              "text-sm cursor-pointer dark:text-[#FEFEFE]",
              selectedImg === "pangram" && "text-primary dark:text-primary"
            )}
            onClick={() => handleSelectImg("pangram")}
          >
            Pangram
          </button>
          <button
            className={twMerge(
              "text-sm cursor-pointer dark:text-[#FEFEFE]",
              selectedImg === "alphabet" && "text-primary dark:text-primary"
            )}
            onClick={() => handleSelectImg("alphabet")}
          >
            Alphabet
          </button>
        </div>
      </div>

      {/* Secondary block */}
      <div className="bg-white flex-1 p-8 rounded-2xl flex flex-col items-start justify-start dark:bg-[#2C2C2E]">
        <h5 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {fontDetails.name}
        </h5>
        <p className="text-sm font-light dark:text-dark">
          {fontDetails.foundry.name}
        </p>
      </div>
    </div>
  );
};

export default FontPreview;
