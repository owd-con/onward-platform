import { useEffect, useRef } from "react";
import { jwtDecode } from "jwt-decode";
import type { UseGoogleLoginProps } from "./types";
import type { GoogleUser } from "../types";

export const useGoogleLogin = ({
  clientId,
  onSuccess,
  onError,
}: UseGoogleLoginProps) => {
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.google || !buttonRef.current) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: any) => {
        try {
          const decoded: any = jwtDecode(response.credential);
          const user: GoogleUser = {
            social_id: decoded.sub,
            email: decoded.email,
            name: decoded.name,
            picture: decoded.picture,
          };
          onSuccess(user);
        } catch (err) {
          onError?.(err);
        }
      },
    });

    window.google.accounts.id.renderButton?.(buttonRef.current, {
      theme: "outline",
      size: "large",
    });
  }, [clientId, onSuccess, onError]);

  return buttonRef;
};
