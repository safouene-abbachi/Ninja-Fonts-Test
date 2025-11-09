import { PAGE_NUMBERS } from "@/const";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { twMerge } from "tailwind-merge";

const Pagination = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = searchParams.get("page") ?? 1;

  const handleRedirect = (pageNumber: number) => {
    const current = Number(currentPage);

    if (current === pageNumber) return;

    const url = pageNumber === 1 ? "/" : `/?page=${pageNumber}`;
    router.push(url);
  };
  const handleNextPage = () => {
    const current = Number(currentPage);
    if (current === PAGE_NUMBERS.length) return;
    const nextPage = current + 1;
    const url = `/?page=${nextPage}`;
    router.push(url);
  };
  const handlePreviousPage = () => {
    const current = Number(currentPage);
    if (current === 1) return;
    const previousPage = current - 1;
    const url = previousPage === 1 ? "/" : `/?page=${previousPage}`;
    router.push(url);
  };
  return (
    <div className="flex justify-start gap-2 my-8 items-center">
      <button onClick={handlePreviousPage} className="cursor-pointer">
        <ArrowLeft
          color={`${Number(currentPage) === 1 ? "#D7D7DB" : "#8E8E93"}`}
        />
      </button>
      {PAGE_NUMBERS.map((number) => (
        <button
          key={number}
          className={twMerge(
            "rounded-2xl px-4 py-2 text-[#8E8E93] cursor-pointer",
            Number(currentPage) === number ? "bg-[#EE585A] text-white" : ""
          )}
          onClick={() => handleRedirect(number)}
        >
          {number}
        </button>
      ))}
      <button onClick={handleNextPage} className="cursor-pointer">
        <ArrowRight
          color={`${
            Number(currentPage) === PAGE_NUMBERS.length ? "#D7D7DB" : "#8E8E93"
          }`}
        />
      </button>
    </div>
  );
};

export default Pagination;
