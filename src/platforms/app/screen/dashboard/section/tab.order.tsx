import { HiPlus } from "react-icons/hi2";

import { Button } from "@/components";
import LoadingDock from "@/platforms/app/components/loading";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import {
  IconBoxReceipt,
  IconLineArrow,
} from "@/platforms/app/components/vector";
import type { RootState } from "@/services/store";
import type { OrderRequest } from "@/services/types";
import { dateFormat } from "@/utils/common";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import EmptySection from "../../../components/empty";
import type { TabContentProps } from "./helper";

const TabOrderContent = ({
  data,
  result,
  onMouseEnter,
}: TabContentProps<OrderRequest>) => {
  const Company = useSelector((state: RootState) => state.userProfile.company);

  const navigate = useNavigate();

  if (result?.isFetching || result?.isLoading) {
    return <LoadingDock />;
  }

  if ((result?.isSuccess && data?.length === 0) || result?.isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className='text-primary' />}
        title={
          Company?.type === "shipper"
            ? "You have to create request to have an order"
            : "You have to win bid to have an order"
        }
        action={
          Company?.type === "shipper" ? (
            <Button
              styleType='link'
              variant='primary'
              className='text-primary items-center font-normal'
              onClick={() => navigate("/a/request/create")}
            >
              <HiPlus />
              Create new request
            </Button>
          ) : (
            <Button
              styleType='link'
              variant='primary'
              className='text-primary items-center font-normal'
              onClick={() => navigate("/a/bid")}
            >
              <HiPlus />
              Find & bid now
            </Button>
          )
        }
      />
    );
  }

  return (
    <div className='w-full'>
      {data?.map((d, i) => {
        return (
          <div
            key={i}
            className='p-3 border-b border-base-300 hover:bg-base-200 cursor-pointer'
            onMouseEnter={() => onMouseEnter?.(d)}
            onMouseLeave={() => onMouseEnter?.({})}
          >
            <div className='flex place-content-between mb-2'>
              <div className='flex place-items-center gap-2'>
                {modaIcon(d?.service?.mode as string, "sm")}

                <div>
                  <div className='text-sm font-semibold leading-5 text-base-content/70'>
                    Order ID:
                  </div>
                  <div className='text-sm font-semibold leading-5 text-base-content'>
                    {d?.code}
                  </div>
                </div>
              </div>
              <div>{statusBadge((d?.document_status as string) ?? "new")}</div>
            </div>
            <div className='flex place-content-between space-y-2'>
              <div className='w-2/3'>
                <div className='text-xs font-semibold leading-5 text-base-content/70'>
                  Carrier
                </div>
                <div className='text-xs font-semibold leading-5 text-primary'>
                  {d?.company?.name || "-"}
                </div>
              </div>
              <div className='w-1/3'>
                <div className='text-xs font-semibold leading-5 text-base-content/70'>
                  ETA
                </div>
                <div className='text-xs font-semibold leading-5 text-base-content'>
                  {dateFormat(d?.eta_date, "DD MMM YYYY")}
                </div>
              </div>
            </div>
            <div className='flex place-content-between relative'>
              <div className='w-1/3'>
                <div className='text-xs font-semibold leading-5 text-base-content/70'>
                  Origin
                </div>
                <div className='text-xs font-semibold leading-5 text-base-content'>
                  {d?.origin?.name}
                </div>
              </div>
              <div className='absolute top-2 left-1/5 w-1/3 px-1'>
                <IconLineArrow />
              </div>
              <div className='w-1/3'>
                <div className='text-xs font-semibold leading-5 text-base-content/70'>
                  Destination
                </div>
                <div className='text-xs font-semibold leading-5 text-base-content'>
                  {d?.destination?.name}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TabOrderContent;
