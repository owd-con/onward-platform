import { useEffect, useRef, useState } from "react";

import { useEnigmaUI } from "@/components";
import RequestDetailDrawer from "./request";

export type DetailType = "request";
export interface DetailIdentifier {
  id: string;
  type: DetailType;
}

export const useDrawerDetail = () => {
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
