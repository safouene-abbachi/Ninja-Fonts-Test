import Image from "next/image";
import React from "react";
import ThemeSwitcher from "../ThemeSwitcher";
import Link from "next/link";

const TopBar = () => {
  return (
    <div className="flex w-full justify-between items-center">
      <Link href="/">
        <Image
          src="/ninja-logo.svg"
          alt="Ninja Fonts Logo"
          width={30}
          height={30}
          className="dark:invert"
        />
      </Link>
      <ThemeSwitcher />
    </div>
  );
};

export default TopBar;
