import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getUserTableColumns } from "../components/UserTableColumns";

import type {
  GetUsersQuery,
  User,
  UserDetails,
  UserStatus,
} from "../types/user.types";

import { selectUserManagement } from "../redux/users.selectors";

import {
  getUserDetailsThunk,
  getUsersThunk,
  updateUserStatusThunk,
} from "../redux/users.thunk";

import { toast } from "sonner";
import type { AppDispatch } from "@/app/store";

import { usersApi } from "../api/users.api";
import { downloadFile } from "@/shared/utils/download-file";

const DEFAULT_QUERY: GetUsersQuery = {
  page: 1,
  limit: 10,
};

const useUserManagement = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { users, pagination, isLoading, error } =
    useSelector(selectUserManagement);

  /* ----------------------------------------
      Query State
  ----------------------------------------- */

  const [query, setQuery] = useState<GetUsersQuery>(DEFAULT_QUERY);

  /* ----------------------------------------
      Debounced Search
  ----------------------------------------- */

  const [debouncedSearch, setDebouncedSearch] = useState(query.search ?? "");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(query.search ?? "");
    }, 1000);

    return () => clearTimeout(timer);
  }, [query.search]);

  /* ----------------------------------------
      Modal State
  ----------------------------------------- */

  const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null);

  const [isUserDetailsOpen, setIsUserDetailsOpen] = useState(false);

  /* ----------------------------------------
      Block / Unblock Confirmation State
  ----------------------------------------- */

  const [userToUpdate, setUserToUpdate] = useState<User | null>(null);

  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  /* ----------------------------------------
      Export State
  ----------------------------------------- */

  const [exportLoading, setExportLoading] = useState<"csv" | "pdf" | null>(
    null,
  );

  /* ----------------------------------------
      Fetch Users
  ----------------------------------------- */

  useEffect(() => {
    dispatch(
      getUsersThunk({
        page: query.page,
        limit: query.limit,
        status: query.status,
        search: debouncedSearch || undefined,
      }) as never,
    );
  }, [dispatch, query.page, query.limit, query.status, debouncedSearch]);

  /* ----------------------------------------
      Query Handlers
  ----------------------------------------- */

  const handleSearchChange = (value: string) => {
    setQuery((prev) => ({
      ...prev,
      page: 1,
      search: value,
    }));
  };

  const handleStatusChange = (value: UserStatus | "All") => {
    setQuery((prev) => ({
      ...prev,
      page: 1,
      status: value === "All" ? undefined : value,
    }));
  };

  const handlePageChange = (page: number) => {
    setQuery((prev) => ({
      ...prev,
      page,
    }));
  };

  /* ----------------------------------------
      View User Details
  ----------------------------------------- */

  const handleView = async (user: User) => {
    try {
      const response = await dispatch(
        getUserDetailsThunk({
          userId: user.id,
        }),
      ).unwrap();

      setSelectedUser(response);
      setIsUserDetailsOpen(true);
    } catch (error) {
      toast.error(error as string);
    }
  };

  /* ----------------------------------------
      Open Block / Unblock Confirmation
  ----------------------------------------- */

  const handleBlock = (user: User) => {
    setUserToUpdate(user);
    setIsStatusModalOpen(true);
  };

  /* ----------------------------------------
      Close Block / Unblock Confirmation
  ----------------------------------------- */

  const closeStatusModal = () => {
    if (isUpdatingStatus) return;

    setUserToUpdate(null);
    setIsStatusModalOpen(false);
  };

  /* ----------------------------------------
      Confirm Block / Unblock
  ----------------------------------------- */

  const confirmUserStatusUpdate = async () => {
    if (!userToUpdate || isUpdatingStatus) return;

    try {
      setIsUpdatingStatus(true);

      const response = await dispatch(
        updateUserStatusThunk({
          userId: userToUpdate.id,
          isActive: userToUpdate.status === "Blocked",
        }),
      ).unwrap();

      toast.success(response.message);

      setUserToUpdate(null);
      setIsStatusModalOpen(false);

      // Refresh the user list after updating status.
      dispatch(
        getUsersThunk({
          page: query.page,
          limit: query.limit,
          status: query.status,
          search: debouncedSearch || undefined,
        }) as never,
      );
    } catch (error) {
      toast.error(error as string);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  /* ----------------------------------------
      Close User Details
  ----------------------------------------- */

  const closeUserDetails = () => {
    setSelectedUser(null);
    setIsUserDetailsOpen(false);
  };

  /* ----------------------------------------
      Table Columns
  ----------------------------------------- */

  const columns = useMemo(
    () =>
      getUserTableColumns({
        onView: handleView,
        onBlock: handleBlock,
      }),
    [],
  );

  const currentStatus: UserStatus | "All" = query.status ?? "All";

  /* ----------------------------------------
      Export Users
  ----------------------------------------- */

  const handleExport = async (format: "csv" | "pdf") => {
    if (exportLoading) return;

    try {
      setExportLoading(format);

      const params = {
        search: debouncedSearch || undefined,
        status: query.status,
      };

      const blob =
        format === "csv"
          ? await usersApi.exportUsersCSV(params)
          : await usersApi.exportUsersPDF(params);

      downloadFile(blob, `users.${format}`);

      toast.success(`Users exported successfully as ${format.toUpperCase()}.`);
    } catch {
      toast.error(`Failed to export users as ${format.toUpperCase()}.`);
    } finally {
      setExportLoading(null);
    }
  };

  /* ----------------------------------------
      Return
  ----------------------------------------- */

  return {
    users,

    columns,

    loading: isLoading,

    error,

    pagination: {
      currentPage: pagination.page,
      totalPages: pagination.totalPages,
      totalItems: pagination.totalItems,
      pageSize: pagination.limit,
      onPageChange: handlePageChange,
    },

    search: query.search ?? "",

    status: currentStatus,

    setSearch: handleSearchChange,
    setStatus: handleStatusChange,

    selectedUser,

    isUserDetailsOpen,

    closeUserDetails,

    // Block / Unblock confirmation
    userToUpdate,
    isStatusModalOpen,
    isUpdatingStatus,
    closeStatusModal,
    confirmUserStatusUpdate,

    // Export
    exportLoading,
    handleExport,
  };
};

export default useUserManagement;
