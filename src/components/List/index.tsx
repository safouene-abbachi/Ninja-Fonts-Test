"use client";
import React, { useState } from "react";
import { FontListProps } from "./types";

import FontCard from "../Cards/FontCard";
import GridLayout from "../Layouts/GridLayout";
import Pagination from "../Pagination";

const List: React.FC<FontListProps> = ({ fonts }) => {
  if (!fonts || fonts.length === 0) {
    return <p className="text-center text-gray-500">No fonts found.</p>;
  }

  return (
    <>
      <GridLayout>
        {fonts.map((font) => (
          <FontCard key={font.idFont} {...font} />
        ))}
      </GridLayout>
      <Pagination />
    </>
  );
};

export default List;
