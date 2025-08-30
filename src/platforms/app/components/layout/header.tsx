import clsx from "clsx";
import type { FC, ReactNode } from "react";

interface HeaderProps {
  children: ReactNode;
  className?: string;
}

const Header: FC<HeaderProps> = ({ className, children }) => {
  return (
    <div
      className={clsx(
        "bg-base-100 border-b border-base-300 p-4 lg:p-6",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Header;
