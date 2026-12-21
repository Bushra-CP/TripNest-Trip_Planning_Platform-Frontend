export const APP_ROUTES = {
  //TRAVELER RELATED
  HOME_PAGE: "/",
  LOGIN: "/login",
  LOGOUT: "/logout",
  REGISTER: "/register",
  OTP_VERIFICATION: "/otp-verification",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  CHANGE_PASSWORD: "/change-password",
  CHANGE_EMAIL: "/change-email",
  TRIPTALES: "/trip-tales",
  POST_DETAILS: "/trip-tales/posts/:postId",
  EDIT_PROFILE: "/edit-profile",
  MY_TRIPS: "/my-trips",
  MY_REPORTS: "/my-reports",
  TRIP_PLAN: "/trip-plan",
  PLAN: "/plan",

  //ADMIN RELATED
  ADMIN_LOGIN: "/admin/login",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_USER_MANAGEMENT: "/admin/users",
  ADMIN_TRIP_TALES_MANAGEMENT: "/admin/trip-tales-management",
  ADMIN_POST_REPORTS: "/admin/post-reports",
  ADMIN_ANALYTICS: "/admin/analytics",

  //ERROR PAGES
  UNAUTHERISED_PAGE: "/403",
  NOT_FOUND_PAGE: "*",
} as const;

export const SERVER_ROUTES = {
  //TRAVELER RELATED
  LOGIN: "/login",
  LOGOUT: "/logout",
  REGISTER: "/register",
  VERIFY_REGISTRATION: "/verify-registration",
  RESEND_OTP: "/resend-otp",
  REFRESH_TOKEN: "/refresh-token",
  GOOGLE: "/google",
  FORGOT_PASSWORD: "/forgot-password",
  VERIFY_RESET_OTP: "/verify-reset-otp",
  RESEND_RESET_OTP: "/resend-reset-otp",
  RESET_PASSWORD: "/reset-password",
  UPDATE_PROFILE_IMAGE: "/update-profile-image",
  GET_PROFILE: "/get-profile",
  UPDATE_PROFILE: "/update-profile",
  CHANGE_PASSWORD: "/change-password",
  CHANGE_EMAIL: "/change-email",
  VERIFY_CHANGE_EMAIL_OTP: "/verify-change-email-otp",
  RESEND_CHANGE_EMAIL_OTP: "/resend-change-email-otp",
  CONVERT_TO_GROUP_TRIP: "/trip-planning/trips/convert-to-group",
  GET_TRIP_BY_THREAD_ID: "/trip-planning/trips/:threadId",
  JOIN_ROOM: "/trip-planning/room/:roomId",
  GET_MESSAGES: "/trip-planning/room/:roomId/messages",

  //AI Trip planning related
  CREATE_VEHICLE: "/trip-planning/vehicles",
  GET_VEHICLES: "/trip-planning/vehicles",
  GET_VEHICLE_BY_ID: "/trip-planning/vehicles/:vehicleId",
  UPDATE_VEHICLE: "/trip-planning/vehicles/:vehicleId",
  DELETE_VEHICLE: "/trip-planning/vehicles/:vehicleId",
  MEMBERS: "/trip-planning/members",
  GET_TRIP_MEMBERS: "/trip-planning/members/:threadId",

  //TripTales RELATED
  CREATE_POST: "/trip-tales/posts",
  GET_TRIPTALES_SIDEBAR: "/trip-tales/sidebar",
  GET_POSTS: "/trip-tales/posts",
  GET_POST_BY_ID: "/trip-tales/posts/:postId",

  // MY TRIPTALES
  GET_MY_PROFILE: "/my-profile",
  GET_MY_POSTS: "/trip-tales/my-posts",
  GET_MY_POST_BY_ID: "/trip-tales/my-posts/:postId",
  UPDATE_MY_POST: "/trip-tales/my-posts/:postId",
  DELETE_MY_POST: "/trip-tales/my-posts/:postId",

  // TRIPTALES LIKES
  LIKE_POST: "/trip-tales/posts/:postId/like",
  UNLIKE_POST: "/trip-tales/posts/:postId/like",
  GET_POST_LIKES: "/trip-tales/posts/:postId/likes",

  // TRIPTALES COMMENTS
  CREATE_POST_COMMENT: "/trip-tales/posts/:postId/comments",
  CREATE_COMMENT_REPLY: "/trip-tales/comments/:commentId/replies",
  GET_POST_COMMENTS: "/trip-tales/posts/:postId/comments",
  UPDATE_COMMENT: "/trip-tales/comments/:commentId",
  DELETE_COMMENT: "/trip-tales/comments/:commentId",

  // POST REPORTS RELATED
  CREATE_POST_REPORT: "/trip-tales/posts/:postId/reports",
  GET_MY_REPORTS: "/trip-tales/my-reports",
  GET_MY_REPORT_BY_ID: "/trip-tales/my-reports/:reportId",
  CANCEL_MY_REPORT: "/trip-tales/my-reports/:reportId",

  //ADMIN RELATED
  ADMIN_USERS: "/admin/users",
  UPDATE_USER_STATUS: "/admin/user/:id",
  GET_USER: "/admin/user/:id",
  ADMIN_KNOWLEDGE_DOCUMENTS: "/admin/knowledge-documents",
  ADMIN_KNOWLEDGE_DOCUMENT_BY_ID: "/admin/knowledge-documents/:id",
  EXPORT_USERS_CSV: "/admin/users/export/csv",
  EXPORT_USERS_PDF: "/admin/users/export/pdf",

  // ADMIN TRIPTALES MANAGEMENT
  ADMIN_TRIPTALES: "/admin/trip-tales",
  ADMIN_TRIPTALES_STATS: "/admin/trip-tales/stats",
  ADMIN_TRIPTALES_BY_ID: "/admin/trip-tales/:postId",
  BLOCK_TRIPTALES_POST: "/admin/trip-tales/:postId/block",
  UNBLOCK_TRIPTALES_POST: "/admin/trip-tales/:postId/unblock",
  EXPORT_TRIPTALES_CSV: "/admin/trip-tales/export/csv",
  EXPORT_TRIPTALES_PDF: "/admin/trip-tales/export/pdf",

  // ADMIN POST REPORT MANAGEMENT
  ADMIN_POST_REPORTS: "/admin/trip-tales/reports",
  ADMIN_POST_REPORTS_STATS: "/admin/trip-tales/reports/stats",
  ADMIN_POST_REPORT_BY_ID: "/admin/trip-tales/reports/:reportId",
  UPDATE_ADMIN_POST_REPORT_STATUS: "/admin/trip-tales/reports/:reportId/status",
  EXPORT_POST_REPORTS_CSV: "/admin/trip-tales/reports/export/csv",
  EXPORT_POST_REPORTS_PDF: "/admin/trip-tales/reports/export/pdf",

  //ADMIN DASHBOARD
  ADMIN_DASHBOARD: "/admin/dashboard",

  // ADMIN ANALYTICS
  ADMIN_ANALYTICS: "/admin/analytics",
} as const;
