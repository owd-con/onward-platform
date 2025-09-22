/* eslint-disable react-hooks/exhaustive-deps */
import clsx from "clsx";
import { useEffect } from "react";
import { HiArrowLeft, HiBell } from "react-icons/hi2";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button, Divider, Loading } from "@/components";
import EmptySection from "./empty";
import { IconBoxReceipt } from "@/shared/vector";

import type { RootState } from "@/services/store";
import type { Notification } from "@/services/types";
import { dateFormat } from "@/utils/common";

import { useNotification } from "@/services/notification/hooks";

const NotificationList = ({ onClose }: { onClose?: () => void }) => {
  const navigate = useNavigate();

  // read from RootState directly (as requested)
  const Auth = useSelector((s: RootState) => s.auth);
  const Notifications = useSelector((s: RootState) => s.notifications);
  const items = Notifications?.items ?? [];

  const {
    getNotification,
    getNotificationResult,
    patchNotification, // will mark read + update slice inside the hook
    patchNotificationResult,
    patchNotificationRead, // will mark all read + update slice inside the hook
    patchNotificationReadResult,
  } = useNotification();

  // Fetch list on mount & after successful mutations
  useEffect(() => {
    if (!Auth?.authenticated) return;
    getNotification({ order_by: "-created_at" });
  }, [
    Auth?.authenticated,
    patchNotificationResult?.isSuccess,
    patchNotificationReadResult?.isSuccess,
  ]);

  // Safe SPA navigate: strip origin if same-origin; open external in new tab
  const safeNavigate = (link?: string) => {
    if (!link) return;

    try {
      const url = new URL(link);
      const isSameOrigin = url.origin === window.location.origin;
      if (isSameOrigin) {
        navigate(url.pathname + url.search + url.hash);
      } else {
        window.open(link, "_blank", "noopener,noreferrer");
      }
    } catch {
      // relative or invalid absolute → treat as SPA path
      navigate(link);
    }
    onClose?.();
  };

  const handleRead = (d: Notification) => {
    // Let the hook handle PATCH + local slice update (no extra dispatches here)
    patchNotification({ id: d.id, payload: { status: "read" } });
    safeNavigate(d.link as string);
  };

  const renderContent = () => {
    if (getNotificationResult.isLoading || getNotificationResult.isFetching) {
      return (
        <div className="text-center text-base-content/70 py-3">
          Loading <Loading variant="dots" />
        </div>
      );
    }

    if (
      (items.length === 0 && getNotificationResult.isSuccess) ||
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
        {items.map((d) => (
          <div
            key={d.id}
            className={clsx(
              "px-4 py-2 border-b border-base-300 group cursor-pointer hover:bg-primary/30 flex flex-1 place-items-center place-content-between",
              d.status === "read" ? "bg-base-100" : "bg-primary/5"
            )}
            onClick={() => handleRead(d as unknown as Notification)}
          >
            <div className="space-y-1 w-full">
              <div className="font-semibold text-sm leading-7 flex gap-2 place-items-center">
                {d.status === "unread" && (
                  <div className="h-2 w-2 bg-primary rounded-full" />
                )}
                {d.title}
              </div>
              <div className="text-xs leading-5">{d.message}</div>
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
      <div className="flex place-items-center place-content-between px-4 py-3 border-b border-base-300">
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
          disabled={items.length === 0}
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
