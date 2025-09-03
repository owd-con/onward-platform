import { MdVerified } from "react-icons/md";
import { useSelector } from "react-redux";

import { IconWarning } from "@/assets/icons";
import { Avatar, Badge, Button } from "@/components";
import type { RootState } from "@/services/store";
import { useNavigate } from "react-router-dom";

export const CompanyCard = () => {
  const navigate = useNavigate();
  const Company = useSelector((state: RootState) => state.userProfile.company);

  if (!Company) return null;

  if (Company.is_verified) {
    return (
      <div className="bg-primary-100 border border-base-300 rounded-xl p-4 shadow-sm w-full flex flex-col gap-4">
        {/* Row: logo | company info */}
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 shrink-0 flex items-center justify-center">
            <Avatar
              src={Company.logo || "/images/no-image.png"}
              className="w-12 h-12"
            />
          </div>

          <div className="min-w-0">
            <div className="font-bold text-base leading-6 capitalize truncate">
              {Company.name}
            </div>
            <div className="text-[10px] leading-3 font-normal text-base-content/70 uppercase">
              {Company.type}
            </div>
          </div>
        </div>

        <Badge
          variant="primary"
          appearance="soft"
          className="!w-full text-xs font-semibold flex items-center justify-center"
        >
          <MdVerified /> Business verified
        </Badge>
      </div>
    );
  }

  if (Company.verify_status === "active") {
    return (
      <div className="border bg-amber-50 border-amber-200 rounded-xl p-4 shadow-sm w-full flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <IconWarning className="h-8 w-8 text-amber-600" />
          <div>
            <div className="font-bold text-base leading-6 capitalize text-amber-900">
              Verification Submitted
            </div>
            <div className="text-[10px] leading-4 font-normal text-base-content/70">
              Thank you for submitting your documents. <br />
              We’ll notify you as soon as your verification is complete.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border bg-amber-50 border-amber-200 rounded-xl p-4 shadow-sm w-full flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <IconWarning className="h-8 w-8 text-amber-600" />
        <div>
          <div className="font-bold text-base leading-6 capitalize text-amber-900">
            Verify your business
          </div>
          <div className="text-[10px] leading-4 font-normal text-base-content/70">
            In order to make a bid, <br />
            you have to verify your business first
          </div>
        </div>
      </div>

      <Button
        variant="warning"
        size="xs"
        className="rounded-full"
        onClick={() =>
          navigate("/a/settings", { state: { tab: "verification" } })
        }
      >
        Verify your business
      </Button>
    </div>
  );
};
