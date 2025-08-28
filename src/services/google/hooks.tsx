/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { jwtDecode } from "jwt-decode";
import type { UseGoogleLoginProps } from "./types";

export const useGoogleLogin = ({
  clientId,
  onSuccess,
  onError,
}: UseGoogleLoginProps) => {
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.google || !buttonRef.current) return;

    buttonRef.current.innerHTML = "";

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: any) => {
        try {
          const decoded: any = jwtDecode(response.credential);
          onSuccess({
            social_id: decoded.sub,
            email: decoded.email,
            name: decoded.name,
            picture: decoded.picture,
          });
        } catch (err) {
          onError?.(err);
        }
      },
    });

    window.google.accounts.id.renderButton?.(buttonRef.current, {
      theme: "outline",
      size: "large",
    });
  }, [clientId]);

  return buttonRef;
};
