import { selectUser } from "@/features/traveler(user)/auth/redux/authSelectors";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export const usePrivacySettings = () => {
  const user = useSelector(selectUser);

  const email = user?.email;
  const provider = user?.provider;

  const isGoogleUser = provider === "GOOGLE";

  const navigate = useNavigate();

  const onChangeEmail = () => {
    if (isGoogleUser) return;

    navigate("/change-email");
  };

  const onChangePassword = () => {
    if (isGoogleUser) return;

    navigate("/change-password");
  };

  return {
    email,
    provider,
    isGoogleUser,
    onChangeEmail,
    onChangePassword,
  };
};
