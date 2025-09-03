import { IconTracker } from "@/assets/icons";
import { Button } from "@/components";
import { ButtonStartChat } from "@/platforms/app/components/button.chat";
import type { FooterRenderCtx } from "@/platforms/app/components/maps/helper";
import type { Leg, OrderRequest } from "@/services/types";
import { useMemo } from "react";
import useLegAction from "./modal.action";

export const FooterAction = ({
  data,
  asShipper = false,
  onConfirm,
}: FooterRenderCtx) => {
  const { makeLegAction } = useLegAction();

  const d = data as OrderRequest;
  const legs: Leg[] = Array.isArray(d?.routes) ? d.routes : [];

  // Decide the next UI state:
  // - non-POD: new -> depart, departed -> arrive
  // - POD (type === "Place of discharge"):
  //   - new -> depart
  //   - status NOT new and NOT delivered -> show dual actions: delivered & disputed
  type NextUI =
    | { kind: "single"; leg: Leg; action: "depart" | "arrive" }
    | { kind: "podFinal"; leg: Leg } // show delivered & disputed
    | null;

  const nextUI: NextUI = useMemo(() => {
    for (const leg of legs) {
      if (leg.status === "new")
        return { kind: "single", leg, action: "depart" };
      if (leg.status === "departed")
        return { kind: "single", leg, action: "arrive" };

      const isPOD = leg.type === "Place of discharge";
      if (isPOD) {
        if (leg.status !== "delivered") {
          return { kind: "podFinal", leg };
        }
      }
    }
    return null;
  }, [legs]);

  const orderId = d?.id ?? "";

  const openActionModal = (
    leg: Leg,
    action: "depart" | "arrive" | "delivered" | "disputed"
  ) =>
    makeLegAction({
      orderId,
      leg,
      action,
      onConfirm: async ({ orderId, legId, action }) => {
        console.log("CONFIRM api call:", { orderId, legId, action });
        onConfirm?.();
      },
    });

  if (d?.document_status === "cancelled") return;

  if (asShipper) {
    return (
      <div className='flex items-center gap-4'>
        <Button
          size='sm'
          variant='primary'
          styleType='outline'
          onClick={() =>
            makeLegAction({
              orderId,
              leg: {} as Leg,
              action: "tracking",
            })
          }
        >
          <IconTracker /> Tracking
        </Button>
        <ButtonStartChat
          user_id={d?.vendor?.partner?.owner_user?.id as string}
          type='carrier'
          size='sm'
          style=''
        />
      </div>
    );
  }

  // Carrier view
  return (
    <div className='flex items-center gap-4'>
      {nextUI?.kind === "single" && (
        <>
          <span
            className='text-xs text-base-content/70 truncate max-w-[240px]'
            title={nextUI.leg?.area?.alias_name || nextUI.leg.type}
          >
            {nextUI.leg.type}
            {nextUI.leg?.area?.alias_name
              ? ` – ${nextUI.leg.area.alias_name}`
              : ""}
          </span>
          <Button
            size='sm'
            variant='primary'
            styleType='outline'
            onClick={() => openActionModal(nextUI.leg, nextUI.action)}
          >
            {nextUI.action === "depart" ? "Mark Departure" : "Mark Arrival"}
          </Button>
        </>
      )}

      {nextUI?.kind === "podFinal" && (
        <>
          <div className='flex gap-2'>
            <Button
              size='sm'
              variant='success'
              styleType='outline'
              onClick={() => openActionModal(nextUI.leg, "delivered")}
            >
              Mark Delivered
            </Button>
            <Button
              size='sm'
              variant='error'
              styleType='outline'
              onClick={() => openActionModal(nextUI.leg, "disputed")}
            >
              Mark Disputed
            </Button>
          </div>
        </>
      )}

      {d?.document_status === "delivered" && (
        <Button
          size='sm'
          variant='primary'
          styleType='outline'
          onClick={() =>
            makeLegAction({
              orderId,
              leg: {} as Leg,
              action: "tracking",
            })
          }
        >
          <IconTracker /> Tracking
        </Button>
      )}

      {/* Chat to shipper is always shown */}
      <ButtonStartChat
        user_id={d?.company?.owner_user?.id as string}
        type='shipper'
        size='sm'
        style=''
      />
    </div>
  );
};
