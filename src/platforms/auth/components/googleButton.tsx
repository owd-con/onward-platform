import { useGoogleLogin } from "@/services/google/hooks";
import type { GoogleUser } from "@/services/types";

type GoogleButtonProps = {
  clientId: string;
  onSuccess: (user: GoogleUser) => void;
  onError?: (err: unknown) => void;
};

const GoogleButton = ({ clientId, onSuccess, onError }: GoogleButtonProps) => {
  const buttonRef = useGoogleLogin({ clientId, onSuccess, onError });

  return <div ref={buttonRef} />;
};

export default GoogleButton;
