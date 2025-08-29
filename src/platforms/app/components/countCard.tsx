import type { FC, ReactNode } from "react";

interface CountCardProps {
  icon: ReactNode;
  title: string;
  count: string | number;
}

const CountCard: FC<CountCardProps> = ({ icon, title, count }) => {
  return (
    <div className="bg-base-100 flex gap-4 border rounded-xl p-5  border-base-300 shadow-xs place-items-center">
      <div className="h-15 w-15 border border-base-300 shadow-xs flex place-items-center place-content-center rounded-md">
        {icon}
      </div>
      <div>
        <div className="font-semibold text-sm leading-5 text-base-content/80">
          {title}
        </div>
        <div className="font-semibold text-3xl leading-8 text-base-content/80">
          {count}
        </div>
      </div>
    </div>
  );
};

export default CountCard;
