import { useEffect, useRef, useState } from "react";

import { useEnigmaUI } from "@/components";
import BidDetailDrawer from "./bid";
import RequestDetailDrawer from "./request";
import DetailOffer from "./request/detail.offer";
import { useDispatch } from "react-redux";
import { setFallback } from "@/services/utils/slice";

export type DetailType = "request" | "offer" | "bid" | string;
export interface DetailIdentifier {
  id: string;
  type: DetailType;
  status?: string;
}

export const useDrawerDetail = () => {
  const dispatch = useDispatch();

  const { openDrawer, closeDrawer } = useEnigmaUI();

  const [showId, setShowId] = useState("");
  const [type, setType] = useState<DetailType | "">("");
  const triggeredByShow = useRef(false);

  const show = ({ id, type }: DetailIdentifier) => {
    triggeredByShow.current = true;
    setShowId(id);
    setType(type);
  };

  const handleClose = (type: string) => {
    closeDrawer(type);
    setShowId("");
  };

  const handleOnSucces = (type: string) => {
    dispatch(setFallback(type));
    handleClose(type);
  };

  useEffect(() => {
    if (triggeredByShow.current && type) {
      triggeredByShow.current = false;

      const drawerContentMap: Record<DetailType, React.ReactElement> = {
        request: (
          <RequestDetailDrawer
            id={showId}
            onClose={() => handleClose("request")}
          />
        ),
        bid: (
          <BidDetailDrawer id={showId} onClose={() => handleClose("request")} />
        ),
        offer: (
          <DetailOffer
            id={showId}
            onClose={() => handleClose("offer")}
            onSuccess={() => handleOnSucces("offer")}
          />
        ),
      };

      openDrawer({
        id: type,
        content: drawerContentMap[type],
      });
    }
  }, [openDrawer, closeDrawer, showId, type]);

  return {
    show,
  };
};
