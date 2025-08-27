import type { GoogleUser } from "../types";

export type UseGoogleLoginProps = {
  clientId: string;
  onSuccess: (user: GoogleUser) => void;
  onError?: (err: unknown) => void;
};
