/**
 * OneSource Repositories
 *
 * Central export point for all data repositories.
 * These repositories abstract data access and will be swapped
 * from mock data to Supabase in the backend phase.
 */

export {
  organizationsRepository,
  getVCFunds,
  getStartups,
  getAccelerators,
} from "./organizations";

export {
  usersRepository,
  isUserInOrganization,
  isUserAdmin,
  isUserPartner,
} from "./users";

export {
  dealsRepository,
  getActiveDealsByFund,
  getNewDealsForReview,
  getHighAlignmentDeals,
} from "./deals";
export type { DealsFilters, DealsSortOptions } from "./deals";

export {
  investmentsRepository,
  getPortfolioStats,
} from "./investments";
export type { PortfolioStats } from "./investments";

export { notificationsRepository } from "./notifications";
