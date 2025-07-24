import { useNavigate } from "react-router-dom";
import ImmersiveAIChat from "@/components/ImmersiveAIChat";

export default function ImmersiveChat() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1); // Go back to previous page
  };

  return <ImmersiveAIChat onClose={handleClose} />;
}
