import React, { useEffect, type FC, type ReactNode } from "react";
import { useSelector } from "react-redux";
import clsx from "clsx";

import { useUserProfile } from "@/services/user/profile/hooks";
import type { RootState } from "@/services/store";
import { Alert } from "@/components";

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
  children
}) => {
  const UserState = useSelector((state: RootState) => state.userProfile.user);

  const { getMe } = useUserProfile();

  useEffect(() => {
    getMe();
  }, []);

  return (
    <div
      className={clsx(
        "bg-base-100 border-b border-base-300 p-4 lg:p-6",
        className
      )}
    >
      {!UserState?.is_verified && (
        <Alert
          className="border-s-10 !border-s-warning !text-warning-content mb-3"
          appearance="soft"
          variant="warning"
          message={
            <span>
              Your profile didn’t complete. Please{" "}
              <a className="font-bold underline cursor-pointer">
                complete your profile
              </a>{" "}
              to start Bidding our Shipper’s request"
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
          <h1 className={clsx("text-xl font-bold leading-8", titleClassName)}>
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
                disabled:
                  actionDisabled || UserState?.is_verified ? false : true,
              }) // ✅ inject disabled
            : action}
        </div>
      </div>
      {children}
    </div>
  );
};

export default Header;
