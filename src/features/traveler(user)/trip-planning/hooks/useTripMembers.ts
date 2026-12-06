import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

import type { AppDispatch, RootState } from "@/app/store";

import { selectUser } from "@/features/traveler(user)/auth/redux/authSelectors";

import {
  selectMembers,
  selectMembersLoading,
  selectMemberUpdating,
} from "@/features/traveler(user)/trip-planning/redux/member/member.selectors";

import { updateMemberThunk } from "@/features/traveler(user)/trip-planning/redux/member/member.thunk";

import { selectRoomId } from "@/features/traveler(user)/trip-planning/redux/trip-planning/trip-planning.selectors";

import type { MemberRole } from "../types/member.types";

const useTripMembers = () => {
  const dispatch = useDispatch<AppDispatch>();

  const members = useSelector(selectMembers);
  const roomId = useSelector(selectRoomId);
  const isLoadingMembers = useSelector(selectMembersLoading);
  const isUpdatingMember = useSelector(selectMemberUpdating);
  const user = useSelector(selectUser);

  const { threadId } = useSelector((state: RootState) => state.aiPlanning);

  const handleRoleChange = async (currentRole: MemberRole) => {
    if (!threadId) {
      toast.error("Trip thread not found");
      return;
    }

    const newRole = currentRole === "GUEST" ? "MEMBER" : "GUEST";

    try {
      await dispatch(
        updateMemberThunk({
          threadId,
          role: newRole,
        }),
      ).unwrap();

      toast.success(
        newRole === "MEMBER" ? "You are now a member" : "You are now a guest",
      );
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to update your role",
      );
    }
  };

  const handleCopyRoomId = async () => {
    if (!roomId) return;

    try {
      await navigator.clipboard.writeText(roomId);
      toast.success("Room ID copied");
    } catch {
      toast.error("Failed to copy Room ID");
    }
  };

  return {
    members,
    roomId,
    isLoadingMembers,
    isUpdatingMember,
    user,
    handleRoleChange,
    handleCopyRoomId,
  };
};

export default useTripMembers;
