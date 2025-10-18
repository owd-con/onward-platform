/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconCustomsClearance } from "@/assets/icons";
import { Badge } from "@/components";
import clsx from "clsx";
import { HiDocumentCheck } from "react-icons/hi2";
import { IoDocumentText, IoShieldCheckmark } from "react-icons/io5";

const serviceMapping = {
  is_insurance: {
    label: "Insurance",
    icon: <IoShieldCheckmark className="h-3 w-3" />,
  },
  is_customs_clearance: {
    label: "Customs Clearance",
    icon: <IconCustomsClearance className="h-3 w-3" />,
  },
  is_certification: {
    label: "Certification",
    icon: <IoDocumentText className="h-3 w-3" />,
  },
  is_inspection_services: {
    label: "Inspection Service",
    icon: <HiDocumentCheck className="h-3 w-3" />,
  },
};

const AssociatedServices = ({
  services,
  className,
}: {
  services: any;
  className?: string;
}) => {
  // ambil list service yang aktif
  const activeServices = Object.entries(serviceMapping).filter(
    ([key]) => services[key]
  );

  return (
    <div className={clsx("flex gap-4 place-items-center", className)}>
      {activeServices.map(([key, { label, icon }]) => (
        <Badge
          key={key}
          size="sm"
          className="!bg-slate-200 !text-base-content !border-slate-200 "
        >
          <span>{icon}</span>
          {label}
        </Badge>
      ))}
    </div>
  );
};

export default AssociatedServices;
