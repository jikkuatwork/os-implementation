/**
 * OneSource Mock Data
 *
 * This module exports all mock data for UI development.
 * Import from here for easy access to all mock data.
 */

// Organizations
export {
  mockOrganizations,
  getOrganizationById,
  getOrganizationsByType,
} from "./organizations";

// Users
export {
  mockUserProfiles,
  mockOrganizationMembers,
  getUserProfileById,
  getMembersByOrganization,
  getUserOrganizations,
} from "./users";

// Deals
export {
  mockDeals,
  mockDealDocuments,
  mockDealComments,
  mockDealTags,
  mockDealStatusHistory,
  getDealById,
  getDealsByFund,
  getDealsByStartup,
  getDealsByStatus,
  getDocumentsByDeal,
  getCommentsByDeal,
  getTagsByDeal,
  getStatusHistoryByDeal,
} from "./deals";

// Investments
export {
  mockInvestorProfiles,
  mockInvestments,
  mockInvestmentRounds,
  getInvestorProfileByOrg,
  getInvestmentsByFund,
  getInvestmentsByStartup,
  getRoundsByStartup,
} from "./investments";

// Notifications
export {
  mockNotifications,
  getNotificationsByUser,
  getUnreadNotificationsByUser,
  getUnreadCount,
} from "./notifications";

// Re-export types for convenience
export type {
  Organization,
  UserProfile,
  OrganizationMember,
  Deal,
  DealDocument,
  DealComment,
  DealTag,
  DealStatusHistory,
  Investment,
  InvestmentRound,
  InvestorProfile,
  Notification,
} from "@/types/database";
