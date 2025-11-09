import { svgDataUri } from "@/utils/svgUri";
import Link from "next/link";
import React from "react";
import { FontFamily } from "../List/types";

const FontCard: React.FC<FontFamily> = ({
  idFont,
  images,
  name,
  url,
  price,
  foundry,
  totalFonts,
}) => {
  return (
    <Link
      key={idFont}
      href={url}
      className="group rounded-4xl border-none p-4 bg-white dark:bg-[#2C2C2E] transition-all"
    >
      <div className="w-full aspect-[5/3] flex items-center justify-center">
        <img
          src={svgDataUri(images.alphabet.svg)}
          alt={name}
          width={343}
          height={151}
          className="object-contain group-hover:scale-105 transition-transform dark:invert"
        />
      </div>
      <div className="flex justify-between items-center px-14">
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {name}
          </h3>
          <p className="text-sm font-light dark:text-dark">{foundry.name}</p>
        </div>
        <div className="flex flex-col text-sm font-light">
          {price?.amount ? (
            <span className="font-light dark:text-dark">
              From {price.currency}
              {price.amount}
            </span>
          ) : (
            <span className=" dark:text-dark">Free</span>
          )}
          <span className=" dark:text-dark">{totalFonts} styles</span>
        </div>
      </div>
    </Link>
  );
};

export default FontCard;
