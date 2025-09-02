import { Button, Drawer } from "@/components";
import { type FC, useEffect, useState } from "react";
import { HiArrowLeft } from "react-icons/hi2";

import type { OrderRequest } from "@/services/types";

import { RequestDetailBody, RequestDetailHeader } from "./detail";

import { MessageEmpty } from "@/assets/icons";
import { useOrderBid } from "@/services/order/bid/hooks";
import type { RootState } from "@/services/store";
import { setFallback } from "@/services/utils/slice";
import { useDispatch, useSelector } from "react-redux";
import EmptySection from "../../empty";
import LoadingDock from "../../loading";
import FormBids from "./form.bid";
import SectionMyBid from "./section.bid";

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const User = useSelector((state: RootState) => state.userProfile.user);

  const { showBidDetail, showBidDetailResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest | null>(null);
  const [stateSuccess, setStateSuccess] = useState<boolean>(false);

  useEffect(() => {
    showBidDetail({ id });
  }, [id]);

  useEffect(() => {
    if (showBidDetailResult?.isSuccess) {
      setData(showBidDetailResult?.data?.data);
    }
  }, [showBidDetailResult]);

  if (!data) return null;
  const my_offer = data?.offer || null;

  return (
    <Drawer
      className='lg:w-xl w-full bg-base-100'
      open={true}
      onClose={onClose}
      closeOnOutsideClick={false}
    >
      <Button
        size='sm'
        styleType='link'
        onClick={onClose}
        className='mt-2 !text-base-content'
      >
        <HiArrowLeft /> Close
      </Button>

      <div className='flex flex-col h-[calc(100vh-30px)] text-xs '>
        {showBidDetailResult.isLoading || showBidDetailResult.isFetching ? (
          <LoadingDock />
        ) : stateSuccess ? (
          <SectionSuccess onClose={onClose} />
        ) : (
          <div className='flex-1 flex flex-col pt-6 space-y-0 min-h-0'>
            <RequestDetailHeader data={data} user={User} />
            <div className='flex flex-col h-full min-h-0'>
              <div className='flex-1 overflow-y-auto scrollbar-hide items-end'>
                <RequestDetailBody data={data} />
              </div>
              {my_offer && (
                <SectionMyBid
                  data={data}
                  reload={() => setStateSuccess(true)}
                  onClose={onClose}
                />
              )}
              {!my_offer && (
                <FormBids
                  id={data.id as string}
                  reload={() => setStateSuccess(true)}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};

const SectionSuccess = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useDispatch();

  const handleOnSuceced = () => {
    dispatch(setFallback("submitted"));
    onClose();
  };

  useEffect(() => {
    dispatch(setFallback(""));
  }, []);

  return (
    <EmptySection
      title=''
      action={
        <div className='text-center'>
          <h1 className='text-primary font-semibold'>
            Your bid has been submitted!
          </h1>
          <p className='text-xs py-4'>
            The shipper will review your offer. <br /> You can track it in
            Submitted Bids.
          </p>
          <Button variant='success' size='xs' onClick={() => handleOnSuceced()}>
            Go to Submitted Bids
          </Button>
        </div>
      }
      icon={<MessageEmpty className='w-34 h-34 opacity-40' />}
    />
  );
};

export default DetailDrawer;
