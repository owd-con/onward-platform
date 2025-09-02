import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";
import CardOrder from "./card";
import type { TabContentProps } from "../../dashboard/section/helper";
import type { FC } from "react";

const TabOrderContent: FC<TabContentProps> = ({ data, result, onClick }) => {
  if (result?.isFetching || result?.isLoading) {
    return <LoadingDock />;
  }

  const isEmpty = result?.isSuccess && (!data || data.length === 0);

  const isError = result?.isError;

  if (isEmpty || isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any active request"
      />
    );
  }

  return (
    <div className="w-full min-h-0 h-full overflow-y-auto scrollbar-hide ">
      {data?.map((d, i) => (
        <CardOrder data={d} key={i} onClick={onClick} />
      ))}
    </div>
  );
};

export default TabOrderContent;
