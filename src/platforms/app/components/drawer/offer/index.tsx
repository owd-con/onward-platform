import type { FC } from "react";
import { HiArrowLeft } from "react-icons/hi2";
import { Button, Drawer } from "@/components";
import OfferDetail from "./detail";

type DetailOfferProps = {
  id: string;
  onClose: () => void;
};

const DetailOffer: FC<DetailOfferProps> = ({ id, onClose }) => {
  return (
    <Drawer
      className="lg:w-xl w-full"
      open={true}
      onClose={onClose}
      closeOnOutsideClick={false}
    >
      <Button
        size="sm"
        styleType="link"
        onClick={onClose}
        className="mt-2 !text-base-content"
      >
        <HiArrowLeft /> Close
      </Button>
      <div className="flex flex-col h-[calc(100vh-40px)] text-xs ">
        <OfferDetail id={id} />
      </div>
    </Drawer>
  );
};

export default DetailOffer;
