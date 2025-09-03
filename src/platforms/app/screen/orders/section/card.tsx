import { Badge, Button } from "@/components";
import { ButtonStartChat } from "@/platforms/app/components/button.chat";
import { modaIcon, statusBadge } from "@/platforms/app/components/utils";
import type { OrderRequest } from "@/services/types";
import { dateFormat } from "@/utils/common";

const CardOrder = ({
  data,
  onClick,
  asShipper = false,
}: {
  data: OrderRequest;
  onClick?: (v: OrderRequest) => void;
  asShipper?: boolean;
}) => {
  return (
    <div className='p-4 space-y-2 border-b border-base-300'>
      <div className='flex place-content-between'>
        <div className='flex place-items-center gap-2'>
          <div>{modaIcon(data?.service?.mode as string, "sm")}</div>
          <div>
            <div className='font-semibold text-sm leading-5'>{data?.code}</div>
            <div className='gap-1 flex place-items-center'>
              <Badge size='xs' appearance='soft'>
                {data?.service?.level === "variant"
                  ? data?.service?.parent?.alias_name
                  : data?.service?.alias_name}
              </Badge>
              <Badge size='xs' appearance='soft'>
                {data?.delivery_type}
              </Badge>
            </div>
          </div>
        </div>
        <div>{statusBadge(data.document_status as string)}</div>
      </div>
      <div className='flex place-content-between place-items-center'>
        <div className='flex  place-items-center flex-1'>
          <div className='flex-1'>
            <div className='font-semibold text-xs leading-5 text-base-content/70'>
              Shipping Date
            </div>
            <div className='font-semibold text-xs leading-5 text-base-content'>
              {dateFormat(data?.shipping_date, "DD MMM YYYY")}
            </div>
          </div>

          <div className='flex-1'>
            <div className='font-semibold text-xs leading-5 text-base-content/70'>
              ETA
            </div>
            <div className='font-semibold text-xs leading-5 text-base-content'>
              {dateFormat(data?.eta_date, "DD MMM YYYY")}
            </div>
          </div>
        </div>

        {asShipper ? (
          <div className='text-end'>
            <div className='font-semibold text-xs leading-5 text-base-content/70'>
              Carrier
            </div>
            <div className='font-semibold text-xs leading-5 text-base-content'>
              {data?.vendor?.name || "-"}
            </div>
          </div>
        ) : (
          <div className='text-end'>
            <div className='font-semibold text-xs leading-5 text-base-content/70'>
              Shipper
            </div>
            <div className='font-semibold text-xs leading-5 text-base-content'>
              {data?.company?.name || "-"}
            </div>
          </div>
        )}
      </div>

      <div className='flex place-content-between place-items-center bg-base-200 px-3 py-1 rounded-xl border border-base-300'>
        <div className='flex-1'>
          <div className='font-semibold text-xs leading-5 text-base-content/70'>
            Origin
          </div>
          <div className='font-semibold text-xs leading-5 text-base-content'>
            {data?.origin?.name}
          </div>
        </div>

        <div className='flex-1 text-end'>
          <div className='font-semibold text-xs leading-5 text-base-content/70'>
            Destination
          </div>
          <div className='font-semibold text-xs leading-5 text-base-content'>
            {data?.destination?.name}
          </div>
        </div>
      </div>

      <div className='flex place-content-between place-items-center'>
        {asShipper ? (
          <ButtonStartChat
            type='carrier'
            user_id={data?.vendor?.partner?.owner_user?.id as string}
          />
        ) : (
          <ButtonStartChat
            type='shipper'
            user_id={data?.company?.owner_user?.id as string}
          />
        )}

        <Button
          size='xs'
          variant='primary'
          styleType='link'
          className='!text-primary'
          onClick={() => onClick?.(data)}
        >
          See detail order
        </Button>
      </div>
    </div>
  );
};

export default CardOrder;
