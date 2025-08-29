import clsx from "clsx";
import type { FC, ReactNode } from "react";

interface BodyProps {
  children: ReactNode;
  className?: string;
}

const Body: FC<BodyProps> = ({ className, children }) => {
  return <div className={clsx("p-6", className)}>{children}</div>;
};

export default Body;
