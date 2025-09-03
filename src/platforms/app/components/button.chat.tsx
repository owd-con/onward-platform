import { Button, type ButtonSize, type ButtonStyle } from "@/components";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

export const ButtonStartChat = ({
  user_id,
  type,
  size = "xs",
  style = "outline",
}: {
  user_id: string;
  type: string;
  size?: string;
  style?: string;
}) => {
  const navigate = useNavigate();

  return (
    <Button
      variant='primary'
      styleType={style as ButtonStyle}
      size={size as ButtonSize}
      onClick={() => {
        navigate(`/a/message?user_id=${user_id}`);
      }}
    >
      <HiChatBubbleLeftRight /> Chat with {type}
    </Button>
  );
};
