import { Button, Input, Tabs, type TabsItem } from "@/components";
import { Page } from "../../components/layout";
import { HiPlus } from "react-icons/hi2";
import { useOrderRequest } from "@/services/order/request/hooks";
import { useEffect, useState } from "react";
import type { OrderRequest } from "@/services/types";
import EmptySection from "../../components/empty";
import { IconBoxReceipt } from "../../components/vector";
import { IconBoxWing, IconSearch } from "@/assets/icons";
import CardRequest from "./section/card";

const RequestScreen = () => {
  const { getOrderRequest, getOrderRequestResult } = useOrderRequest();

  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<string>("submitted");
  const [data, setData] = useState<OrderRequest[]>([]);

  const items: TabsItem[] = [
    {
      label: "Request List",
      value: "submitted",
    },
    {
      label: "Approved Request",
      value: "approved",
    },
    {
      label: "Pending Payments",
      value: "pending",
    },
    {
      label: "Request History",
      value: "finished",
    },
  ];

  useEffect(() => {
    if (getOrderRequestResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getOrderRequest({ status });
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getOrderRequest({ search, status });
    }, 500);

    return () => clearTimeout(handler);
  }, [search, status]);

  useEffect(() => {
    if (getOrderRequestResult.isSuccess) {
      setData(getOrderRequestResult?.data?.data);
    }
  }, [getOrderRequestResult]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header className="flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between">
        <div>
          <h1 className="text-xl font-bold leading-8">Request</h1>
          <p className="text-sm font-normal leading-5 text-base-content/50">
            Create and manage all your shipment request
          </p>
        </div>
        <Button>
          <HiPlus /> Create Shipment Request
        </Button>
      </Page.Header>
      <Page.Body className="flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="bg-base-100 rounded-xl p-4 shadow-xs flex-1 min-h-0 w-full h-full">
          <Tabs
            value={status}
            onChange={setStatus}
            items={items}
            tabWrapperClass="flex-col lg:flex-row"
            tabClass="flex-1 py-2 lg:py-0"
            variant="boxed"
            className="h-full "
          >
            <div className="my-3">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari"
                className="!rounded-xl"
                prefix={<IconSearch className="h-5 w-5" />}
                suffix={
                  search && (
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSearch("");
                      }}
                      variant="error"
                      shape="circle"
                      size="xs"
                      styleType="soft"
                      className="text-error hover:text-base-100 !p-0"
                    >
                      &times;
                    </Button>
                  )
                }
              />
            </div>
            <EmptySection
              icon={<IconBoxReceipt className="text-primary" />}
              title="You don’t have any active request"
              show={
                getOrderRequestResult?.isSuccess &&
                (data?.length === 0 || !data)
              }
            />

            <div className="w-full overflow-y-auto scrollbar-hide space-y-3">
              {data?.map((d, i) => (
                <CardRequest
                  data={d}
                  key={i}
                  reload={() => getOrderRequest({ search, status })}
                />
              ))}
            </div>
          </Tabs>
        </div>
        <div className="bg-base-100 rounded-xl p-4 shadow-sm w-xs h-fit space-y-4">
          <div className="border-b-2 border-base-300 border-dashed pb-4">
            <div className="text-xl font-bold leading-8">
              Reminders & Updates
            </div>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Stay informed with the latest actions you need to take
            </p>
          </div>

          <div>
            <EmptySection
              icon={
                <IconBoxWing className="[--color-1:theme(colors.gray.500)] [--color-2:theme(colors.gray.300)] [--color-3:theme(colors.gray.700)]" />
              }
              title="It’s empty now"
            />
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default RequestScreen;
