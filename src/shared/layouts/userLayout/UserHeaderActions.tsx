import { ChevronDown } from "lucide-react";
import { useSelector } from "react-redux";
import { selectUser } from "@/features/traveler(user)/auth/redux/authSelectors";
import { useHeader } from "@/shared/hooks/useHeader";
import AccountDropdown from "./AccountDropdown";

const UserHeaderActions = () => {
  const user = useSelector(selectUser);

  const hasProfileImage = Boolean(user?.profileImage);

  const { dropdownRef, isDropdownOpen, toggleDropdown, closeDropdown } =
    useHeader();

  return (
    <div className="flex items-center gap-5">
      {/* Avatar */}

      <div
        ref={dropdownRef}
        className={`relative ${isDropdownOpen ? "z-9999" : "z-auto"}`}
      >
        <button
          onClick={toggleDropdown}
          className="
            flex
            items-center
            gap-2
            rounded-full
            transition
          "
        >
          {hasProfileImage ? (
            <img
              src={user!.profileImage}
              alt="profile"
              className="h-10 w-10 rounded-full border-2 border-[#6c63ff] object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#6c63ff] bg-[#6c63ff] text-lg font-bold text-white">
              {user?.fullName?.[0]?.toUpperCase() || "U"}
            </div>
          )}

          <ChevronDown
            size={16}
            className={`transition ${isDropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isDropdownOpen && <AccountDropdown onClose={closeDropdown} />}
      </div>
    </div>
  );
};

export default UserHeaderActions;
