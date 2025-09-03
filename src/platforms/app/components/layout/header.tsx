import clsx from "clsx";
import React, { type FC, type ReactNode } from "react";
import { useSelector } from "react-redux";

import { Alert, Button } from "@/components";
import type { RootState } from "@/services/store";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  className?: string;
  action?: React.ReactElement<{ disabled?: boolean }>;
  actionDisabled?: boolean; // ✅ tambahan
  title?: ReactNode;
  titleClassName?: string;
  subtitle?: ReactNode;
  subtitleClassName?: string;
  children?: React.ReactNode;
}

const Header: FC<HeaderProps> = ({
  className,
  action,
  actionDisabled,
  subtitle,
  subtitleClassName,
  title,
  titleClassName,
  children,
}) => {
  const Profile = useSelector((state: RootState) => state.userProfile);
  const navigate = useNavigate();

  const isVerify =
    Profile?.user?.usergroup?.name === "carrier"
      ? Profile.company?.is_verified
      : Profile.user?.is_verified;

  return (
    <div
      className={clsx(
        "bg-base-100 border-b border-base-300 p-4 lg:p-6",
        className
      )}
    >
      {!isVerify && (
        <Alert
          className='border-s-10 !border-s-warning !text-warning-content mb-3'
          appearance='soft'
          variant='warning'
          message={
            <span>
              {Profile?.user?.usergroup?.name === "carrier"
                ? "Your business profile didn’t complete. Please "
                : "Your profile didn’t complete. Please "}
              <Button
                variant='secondary'
                styleType='link'
                className='!text-warning-content !p-0 font-bold'
                size='sm'
                onClick={() => navigate("/a/settings")}
              >
                {Profile?.user?.usergroup?.name === "carrier"
                  ? "complete your business profile"
                  : "complete your profile"}
              </Button>
              {Profile?.user?.usergroup?.name === "carrier"
                ? " to start Bidding our Shipper’s request"
                : " to create shipment requests and manage orders."}
            </span>
          }
        />
      )}
      <div
        className={clsx(
          action &&
            "flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between"
        )}
      >
        <div>
          <h1 className={clsx("text-xl font-bold leading-8 ", titleClassName)}>
            {title}
          </h1>
          <p
            className={clsx(
              "text-sm font-normal leading-5 text-base-content/50",
              subtitleClassName
            )}
          >
            {subtitle}
          </p>
        </div>

        <div>
          {action && React.isValidElement(action)
            ? React.cloneElement(action, {
                disabled: actionDisabled || isVerify ? false : true,
              }) // ✅ inject disabled
            : action}
        </div>
      </div>
      {children}
    </div>
  );
};

export default Header;
