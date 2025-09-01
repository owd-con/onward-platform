import { Badge, Button, Drawer, Tabs, type TabsItem } from "@/components";
import { type FC, useEffect, useState } from "react";
import { HiArrowLeft } from "react-icons/hi2";

import { useOrderRequest } from "@/services/order/request/hooks";
import type { OrderRequest } from "@/services/types";

import { RequestDetailBody, RequestDetailHeader } from "./detail";

import RequestOffer from "./offer";
import OfferDetail from "../offer/detail";
import LoadingDock from "../../loading";
import { useSelector } from "react-redux";
import type { RootState } from "@/services/store";
import FormBids from "./form.bid";

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const User = useSelector((state: RootState) => state.userProfile.user);

  const { showOrderRequest, showOrderRequestResult } = useOrderRequest();
  const [data, setData] = useState<OrderRequest | null>(null);

  const [view, setView] = useState<string>("detail");
  const [offerID, setOfferID] = useState<string>("");

  const items: TabsItem[] = [
    {
      label: "Informarion",
      value: "detail",
    },
    {
      label: (
        <div className="flex gap-2.5">
          Offer List{" "}
          {(data?.total_offers as number) > 0 && (
            <Badge size="xs">{data?.total_offers}</Badge>
          )}
        </div>
      ),
      value: "offer",
    },
  ];

  useEffect(() => {
    showOrderRequest({ id });
  }, [id]);

  useEffect(() => {
    if (showOrderRequestResult?.isSuccess) {
      setData(showOrderRequestResult?.data?.data);
    }
  }, [showOrderRequestResult]);

  const changeView = (v: string) => {
    setView(v);
  };

  if (!data) return null;

  return (
    <Drawer
      className="lg:w-xl w-full bg-base-100"
      open={true}
      onClose={onClose}
      closeOnOutsideClick={false}
    >
      {view === "offerDetail" ? (
        <>
          <Button
            size="sm"
            styleType="link"
            onClick={() => changeView("offer")}
            className="mt-2 !text-primary"
          >
            <HiArrowLeft /> Back to Offer List
          </Button>

          <div className="flex flex-col h-[calc(100vh-40px)] text-xs ">
            <OfferDetail id={offerID} />
          </div>
        </>
      ) : (
        <>
          <Button
            size="sm"
            styleType="link"
            onClick={onClose}
            className="mt-2 !text-base-content"
          >
            <HiArrowLeft /> Close
          </Button>

          <div className="flex flex-col h-[calc(100vh-30px)] text-xs ">
            {showOrderRequestResult.isLoading ||
            showOrderRequestResult.isFetching ? (
              <LoadingDock />
            ) : (
              <div className="flex-1 flex flex-col pt-6 space-y-6 min-h-0">
                <RequestDetailHeader data={data} user={User} />
                {User?.usergroup?.name !== "superuser" && (
                  <Tabs
                    size="sm"
                    value={view}
                    onChange={changeView}
                    items={items}
                    tabWrapperClass="flex-row border-b border-base-200 px-4 mb-5"
                    tabClass="py-2 lg:py-0 "
                    variant="bordered"
                    className="h-full"
                  >
                    <div className="w-full overflow-y-auto scrollbar-hide space-y-3">
                      {view === "detail" ? (
                        <RequestDetailBody data={data} />
                      ) : (
                        <RequestOffer
                          data={data}
                          reload={() => showOrderRequest({ id })}
                          onDetailView={(v) => {
                            changeView("offerDetail");
                            setOfferID(v);
                          }}
                        />
                      )}
                    </div>
                  </Tabs>
                )}

                {User?.usergroup?.name === "carrier" && (
                  <div className="flex flex-col h-full min-h-0">
                    <div className="flex-1 overflow-y-auto scrollbar-hide">
                      <RequestDetailBody data={data} />
                    </div>
                    <FormBids
                      id={data.id as string}
                      reload={() => showOrderRequest({ id })}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </Drawer>
  );
};

export default DetailDrawer;
