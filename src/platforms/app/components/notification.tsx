/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiArrowLeft, HiBell } from "react-icons/hi2";
import clsx from "clsx";

import { useNotification } from "@/services/notification/hooks";
import type { Notification } from "@/services/types";
import type { RootState } from "@/services/store";
import { dateFormat } from "@/utils/common";

import { Button, Divider, Loading } from "@/components";

import { IconBoxReceipt } from "./vector";
import EmptySection from "./empty";
import { useSelector } from "react-redux";
// import { useDrawerDetail } from "./drawer";

const NotificationList = ({ onClose }: { onClose?: () => void }) => {
  const Auth = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const {
    getNotification,
    getNotificationResult,
    patchNotification,
    patchNotificationResult,
    patchNotificationRead,
    patchNotificationReadResult,
  } = useNotification();

  const [data, setData] = useState<Notification[]>([]);
  // const { show } = useDrawerDetail();

  const handleRead = (d: Notification) => {
    const payload = {};

    patchNotification({ id: d?.id, payload });

    const url = new URL(d.link as string);
    const path = url.pathname + url.search;

    navigate(path);

    // emergency only
    // const searchParams = new URLSearchParams(d.link as string);
    // const id = searchParams.get("id");
    // const type = url.pathname.split("/").filter(Boolean);

    // show({ id: id as string, type: type[1] });
  };

  useEffect(() => {
    if (Auth?.authenticated) {
      getNotification({ order_by: "-created_at" });
    }
  }, [
    Auth,
    patchNotificationResult?.isSuccess,
    patchNotificationReadResult?.isSuccess,
  ]);

  useEffect(() => {
    if (getNotificationResult.isSuccess) {
      setData(getNotificationResult.data?.data);
    }
  }, [getNotificationResult]);

  const renderContent = () => {
    if (getNotificationResult.isLoading || getNotificationResult.isFetching) {
      return (
        <div className="text-center text-base-content/70 py-3">
          Loading <Loading variant="dots" />
        </div>
      );
    }

    if (
      (data?.length === 0 && getNotificationResult.isSuccess) ||
      getNotificationResult.isError
    ) {
      return (
        <EmptySection
          icon={<IconBoxReceipt />}
          title="you dont have any notification"
        />
      );
    }

    return (
      <div>
        {data?.map((d, i) => (
          <div
            className={clsx(
              "px-4 py-2 border-b border-base-300 group cursor-pointer hover:bg-primary/30 flex flex-1 place-items-center place-content-between",
              d.status === "read" ? "bg-base-100" : "bg-primary/5"
            )}
            key={i}
            onClick={() => handleRead(d)}
          >
            <div className="space-y-1">
              <div
                className={clsx(
                  "font-semibold text-sm leading-7 flex gap-2 place-items-center"
                )}
              >
                {d?.status === "unread" && (
                  <div className="h-2 w-2 bg-primary rounded-full" />
                )}
                {d.title}
              </div>
              <div className={clsx("text-xs leading-5")}>{d.message}</div>
              <div className="text-end text-xs font-semibold leading-5 text-base-content/50">
                {dateFormat(d.created_at)}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col flex-1 h-full min-h-0">
      <div className="flex place-items-center place-content-between px-4 py-3 border-b border-base-300 ">
        <div className="font-bold capitalize flex place-items-center gap-2 text-sm">
          {onClose && (
            <>
              <Button shape="circle" size="xs" onClick={() => onClose?.()}>
                <HiArrowLeft />
              </Button>
              <Divider direction="horizontal" className="!w-2 !m-0" />
            </>
          )}
          <HiBell className="h-5 w-5" /> notification
        </div>
        <Button
          size="sm"
          variant="primary"
          styleType="soft"
          isLoading={patchNotificationReadResult?.isLoading}
          onClick={() => patchNotificationRead({})}
        >
          Read all
        </Button>
      </div>
      <div className="flex-1 h-full min-h-0 overflow-auto scrollbar-hide">
        {renderContent()}
      </div>
    </div>
  );
};

export default NotificationList;
