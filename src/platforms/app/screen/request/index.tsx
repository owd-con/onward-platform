import { useEffect, useState } from "react";
import { HiPlus } from "react-icons/hi2";
import { useSelector } from "react-redux";

import { Alert, Button, Input, Tabs, type TabsItem } from "@/components";

import type { RootState } from "@/services/store";
import type { OrderRequest } from "@/services/types";
import { useOrderRequest } from "@/services/order/request/hooks";
import { IconBoxWing, IconSearch } from "@/assets/icons";

import { Page } from "../../components/layout";
import EmptySection from "../../components/empty";
import { IconBoxReceipt } from "../../components/vector";
import CardRequest from "./section/card";
import LoadingDock from "../../components/loading";

const RequestScreen = () => {
  const UserState = useSelector((state: RootState) => state.userProfile.user);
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
      value: "accepted",
    },
    {
      label: "Request History",
      value: "completed",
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
      <Page.Header
        title="Request"
        subtitle="Create and manage all your shipment request"
        action={
          <Button>
            <HiPlus /> Create Shipment Request
          </Button>
        }
      />
      <Page.Body className="flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="bg-base-100 rounded-xl p-4 shadow-xs w-full ">
          <Tabs
            value={status}
            onChange={(v) => {
              setData([]);
              setStatus(v);
            }}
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

            {getOrderRequestResult.isFetching ||
            getOrderRequestResult.isLoading ? (
              <LoadingDock />
            ) : (
              <>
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
                      view={status}
                      key={i}
                      reload={() => getOrderRequest({ search, status })}
                    />
                  ))}
                </div>
              </>
            )}
          </Tabs>
        </div>
        <div className="bg-base-100 rounded-xl p-4 shadow-sm w-full lg:w-xs lg:h-fit space-y-4">
          <div className="border-b-2 border-base-300 border-dashed pb-4">
            <div className="text-xl font-bold leading-8">
              Reminders & Updates
            </div>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Stay informed with the latest actions you need to take
            </p>
          </div>

          <div>
            {!UserState?.is_verified ? (
              <Alert
                className="!border-warning !text-warning-content mb-3"
                appearance="soft"
                title="Verify your email"
                variant="warning"
                message="Please verify your email to create shipment requests and manage orders."
              >
                <Button
                  className="rounded-2xl"
                  shape="block"
                  size="sm"
                  variant="warning"
                >
                  Verify now
                </Button>
              </Alert>
            ) : (
              <EmptySection
                icon={
                  <IconBoxWing className="[--color-1:theme(colors.gray.500)] [--color-2:theme(colors.gray.300)] [--color-3:theme(colors.gray.700)]" />
                }
                title="It’s empty now"
              />
            )}
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default RequestScreen;
