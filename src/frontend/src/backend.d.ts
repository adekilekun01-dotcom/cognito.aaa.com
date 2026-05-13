import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SubmitRequest {
    categoryId: CategoryId;
    content: string;
    aiQualityMetadata?: AiQualityMetadata;
    contributionType: ContributionType;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type LeaseAcceptanceId = bigint;
export interface LeaderboardEntry {
    displayName: string;
    userId: UserId;
    rank: bigint;
    tier: UserTier;
    totalContributions: bigint;
    totalEarnings: bigint;
    approvedContributions: bigint;
}
export interface ContributionExportRecord {
    id: string;
    status: string;
    content: string;
    rewardAmount: number;
    timestamp: bigint;
    category: string;
}
export interface VerifiedCredentialPublic {
    expiresAt: Timestamp;
    credentialType: string;
    issuedAt: Timestamp;
}
export interface CoachClientRelationshipPublic {
    status: CoachClientStatus;
    clientId: UserId;
    coachId: UserId;
    monthlyFee: bigint;
    startDate: Timestamp;
}
export interface CategoryPublic {
    id: CategoryId;
    displayOrder: bigint;
    icon: string;
    name: string;
    description: string;
    isActive: boolean;
    rewardRate: bigint;
}
export interface CheckoutRequest {
    cancelUrl: string;
    subscriptionType: SubscriptionType;
    coachId?: string;
    successUrl: string;
}
export interface RegisterRequest {
    displayName: string;
    email: string;
}
export interface CompanyDashboard {
    totalUsersReached: bigint;
    totalSpend: bigint;
    pendingInvoices: Array<CompanyInvoicePublic>;
    activeRequests: Array<CompanyDataRequestPublic>;
    activeLeaseCount: bigint;
}
export interface VaultSubscriptionPublic {
    id: string;
    status: VaultSubscriptionStatus;
    nextBillingDate: Timestamp;
    vaultType: VaultType;
    owner: UserId;
    monthlyFee: bigint;
    startDate: Timestamp;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface PlatformStats {
    totalApprovedContributions: bigint;
    totalContributions: bigint;
    pendingReviewCount: bigint;
    totalUsers: bigint;
    totalRewardsAllocated: bigint;
}
export interface SessionView {
    id: string;
    clientId: UserId;
    lastActivity: Timestamp;
    createdAt: Timestamp;
    isEncrypted: boolean;
    coachId: UserId;
    messageCount: bigint;
    payloadHash: string;
    encryptedPayload: string;
}
export interface UserDataLeaseAcceptancePublic {
    id: LeaseAcceptanceId;
    status: LeaseAcceptanceStatus;
    totalEarnedCredits: bigint;
    endedAt?: Timestamp;
    userId: UserId;
    anonymizationProofHash?: string;
    acceptedAt: Timestamp;
    offerId: LeaseOfferId;
}
export interface StripeCustomerPublic {
    expYear: bigint;
    billingStatus: SubscriptionBillingStatus;
    userId: UserId;
    last4: string;
    expMonth: bigint;
    stripeCustomerId: string;
    brand: string;
}
export type LeaseOfferId = bigint;
export type CompanyInvoiceId = bigint;
export interface VaultEntryPublic {
    id: string;
    owner: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    dataHash: string;
    encryptedData: string;
}
export type CompanyRequestId = bigint;
export interface LeaseExportRecord {
    id: string;
    status: string;
    dateCreated: bigint;
    compensationAmount: number;
    companyName: string;
}
export type CredentialId = bigint;
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface CredentialShareRecord {
    isRevoked: boolean;
    holderPrincipal: Principal;
    sharedAt: Timestamp;
    credentialType: string;
    credentialId: string;
    verificationUrl: string;
}
export type UserId = Principal;
export interface PublicProfile {
    id: UserId;
    totalRatings: bigint;
    displayName: string;
    socialLinks: {
        twitterUrl?: string;
        githubUrl?: string;
        instagramUrl?: string;
        discordUrl?: string;
        youtubeUrl?: string;
        linkedinUrl?: string;
    };
    tier: UserTier;
    verifiedCredentials: Array<VerifiedCredentialPublic>;
    contributionCount: bigint;
    averageRating: number;
    stake: bigint;
    totalEarnings: bigint;
    approvedContributions: bigint;
}
export interface LeaseOfferPublic {
    id: LeaseOfferId;
    durationDays: bigint;
    status: LeaseOfferStatus;
    startedAt: Timestamp;
    requestId: CompanyRequestId;
    monthlyPriceCredits: bigint;
    expiresAt: Timestamp;
    description: string;
    dataTypes: Array<string>;
    companyName: string;
}
export interface CompanyLeaseStatsPublic {
    requestId: CompanyRequestId;
    totalSpend: bigint;
    totalUsersInvited: bigint;
    lastActivityAt: Timestamp;
    dataDownloadCount: bigint;
    totalAccepted: bigint;
    totalDeclined: bigint;
}
export type Timestamp = bigint;
export interface ReviewRequest {
    status: ContributionStatus;
    contributionId: ContributionId;
    adminNote: string;
}
export interface CoachEarnings {
    activeSeatCount: bigint;
    seatFeeRevenue: bigint;
    coachId: UserId;
    totalRevenue: bigint;
    transactionFeeRevenue: bigint;
    monthlyMrr: bigint;
}
export interface UpsertCategoryRequest {
    id?: CategoryId;
    displayOrder: bigint;
    icon: string;
    name: string;
    description: string;
    isActive: boolean;
    rewardRate: bigint;
}
export interface SocialLinks {
    twitterUrl?: string;
    githubUrl?: string;
    instagramUrl?: string;
    discordUrl?: string;
    youtubeUrl?: string;
    linkedinUrl?: string;
}
export interface PlatformRevenue {
    totalVaultRevenue: bigint;
    totalSeatFees: bigint;
    totalCoachSaasFees: bigint;
    totalMarketplaceFees: bigint;
    totalRevenue: bigint;
}
export interface VerifiedCredentialPublic__1 {
    id: CredentialId;
    proofHash: string;
    expiresAt: Timestamp;
    userId: UserId;
    credentialType: CredentialType;
    renewedAt?: Timestamp;
    issuedAt: Timestamp;
}
export interface CompanyDataRequestPublic {
    id: CompanyRequestId;
    durationDays: bigint;
    status: CompanyRequestStatus;
    compensationPerUser: bigint;
    monthlyPriceCredits: bigint;
    approvedAt?: Timestamp;
    useCase: string;
    submittedAt: Timestamp;
    submittedBy: CompanyId;
    description: string;
    dataTypes: Array<string>;
    targetCohortSize: bigint;
    adminNote?: string;
    privacyAssuranceStatement: string;
    companyName: string;
    requestedDataTypes: Array<string>;
    linkedPriorRequestId?: CompanyRequestId;
}
export interface AiTwinSubscriptionPublic {
    id: string;
    status: AiTwinSubscriptionStatus;
    coachId: string;
    monthlyFee: bigint;
    subscriber: UserId;
    startDate: Timestamp;
}
export interface UpdateProfileRequest {
    displayName: string;
    socialLinks?: SocialLinks;
    email: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface RewardConfigPublic {
    bronzeMultiplierBps: bigint;
    silverMultiplierBps: bigint;
    silverThreshold: bigint;
    baseReward: bigint;
    goldThreshold: bigint;
    goldMultiplierBps: bigint;
}
export interface AnonymizationLog {
    id: bigint;
    userId: UserId;
    anonymizedAt: Timestamp;
    acceptanceId: LeaseAcceptanceId;
    piiFieldsRemoved: Array<string>;
}
export type RatingId = bigint;
export interface PublicCredentialView {
    verificationDate: Timestamp;
    expiresAt?: Timestamp;
    isRevoked: boolean;
    credentialType: string;
    isActive: boolean;
    holderAlias: string;
}
export interface DataExportResponse {
    contributions: Array<ContributionExportRecord>;
    totalLeases: bigint;
    totalContributions: bigint;
    totalLeaseEarnings: number;
    leases: Array<LeaseExportRecord>;
}
export type ContributionId = bigint;
export interface CompanyInvoicePublic {
    id: CompanyInvoiceId;
    status: InvoiceStatus;
    netToUsers: bigint;
    requestId: CompanyRequestId;
    platformFee: bigint;
    amountCharged: bigint;
    paidAt?: Timestamp;
}
export interface BillingRecord {
    id: string;
    status: BillingRecordStatus;
    stripeChargeId: string;
    subscriptionRef: string;
    userId: UserId;
    subscriptionType: SubscriptionType;
    currency: string;
    timestamp: Timestamp;
    stripeSessionId: string;
    amount: bigint;
}
export interface CoachProfilePublic {
    id: string;
    bio: string;
    displayName: string;
    createdAt: Timestamp;
    coach: UserId;
    isActive: boolean;
    specialty: string;
    rating: number;
    monthlyFee: bigint;
    subscriberCount: bigint;
}
export interface SessionKey {
    publicKeyHint: string;
    sessionId: string;
}
export interface UserProfilePublic {
    id: UserId;
    displayName: string;
    socialLinks: SocialLinks;
    createdAt: Timestamp;
    tier: UserTier;
    contributionCount: bigint;
    stake: bigint;
    isSuspended: boolean;
    totalEarnings: bigint;
    approvedContributions: bigint;
}
export interface CredentialClaimPublic {
    id: CredentialClaimId;
    status: CredentialClaimStatus;
    userId: UserId;
    credentialType: CredentialType;
    submittedAt: Timestamp;
    reviewedAt?: Timestamp;
    adminNote?: string;
    userStatement: string;
}
export type CheckoutSessionResult = {
    __kind__: "ok";
    ok: {
        sessionUrl: string;
        sessionId: string;
    };
} | {
    __kind__: "err";
    err: string;
};
export interface UserRatingSummary {
    totalRatings: bigint;
    averageStars: number;
}
export type CredentialType = string;
export interface CompanyProfilePublic {
    id: CompanyId;
    status: CompanyProfileStatus;
    createdAt: Timestamp;
    website: string;
    contactEmail: string;
    companyName: string;
    industry: string;
}
export type CompanyId = Principal;
export interface AiQualityMetadata {
    sentimentLabel: string;
    wordCount: bigint;
    qualityScore: number;
    gradeLetter: string;
}
export type CredentialClaimId = bigint;
export type CategoryId = bigint;
export interface ContributionPublic {
    id: ContributionId;
    categoryId: CategoryId;
    status: ContributionStatus;
    content: string;
    userId: UserId;
    createdAt: Timestamp;
    aiQualityMetadata?: AiQualityMetadata;
    adminNote: string;
    updatedAt: Timestamp;
    rewardAllocated: bigint;
    contributionType: ContributionType;
}
export enum AiTwinSubscriptionStatus {
    active = "active",
    cancelled = "cancelled"
}
export enum BillingRecordStatus {
    pending = "pending",
    paid = "paid",
    refunded = "refunded",
    failed = "failed"
}
export enum CoachClientStatus {
    active = "active",
    inactive = "inactive"
}
export enum CompanyProfileStatus {
    active = "active",
    pending_approval = "pending_approval",
    suspended = "suspended"
}
export enum ContributionStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum ContributionType {
    structured = "structured",
    text = "text",
    preference = "preference",
    opinion = "opinion"
}
export enum CredentialClaimStatus {
    verified = "verified",
    pending = "pending",
    rejected = "rejected"
}
export enum InvoiceStatus {
    pending = "pending",
    paid = "paid",
    refunded = "refunded"
}
export enum LeaderboardPeriod {
    allTime = "allTime",
    monthly = "monthly",
    weekly = "weekly"
}
export enum LeaseAcceptanceStatus {
    active = "active",
    ended = "ended"
}
export enum LeaseOfferStatus {
    active = "active",
    cancelled = "cancelled",
    expired = "expired"
}
export enum SubscriptionBillingStatus {
    active = "active",
    cancelled = "cancelled",
    payment_failed = "payment_failed",
    past_due = "past_due"
}
export enum SubscriptionType {
    clientSeat = "clientSeat",
    aiTwin = "aiTwin",
    userVault = "userVault",
    coachVault = "coachVault"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum UserTier {
    bronze = "bronze",
    gold = "gold",
    silver = "silver"
}
export enum VaultSubscriptionStatus {
    active = "active",
    cancelled = "cancelled",
    suspended = "suspended"
}
export enum VaultType {
    coach = "coach",
    user = "user"
}
export interface backendInterface {
    acceptLeaseOffer(offerId: LeaseOfferId): Promise<{
        __kind__: "ok";
        ok: LeaseAcceptanceId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addClientToCoach(clientId: UserId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminAllocateReward(contributionId: ContributionId, amount: bigint): Promise<void>;
    adminDeleteCategory(categoryId: CategoryId): Promise<void>;
    adminEditCompanyRequest(id: CompanyRequestId, companyName: string | null, dataTypes: Array<string> | null, monthlyPriceCredits: bigint | null, durationDays: bigint | null, description: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminGetAnonymizationLog(userId: UserId | null): Promise<Array<AnonymizationLog>>;
    adminGetPendingQueue(): Promise<Array<ContributionPublic>>;
    adminGetUser(userId: UserId): Promise<UserProfilePublic | null>;
    adminListAllCategories(): Promise<Array<CategoryPublic>>;
    adminListCompanies(): Promise<Array<CompanyProfilePublic>>;
    adminListCompanyRequests(status: CompanyRequestStatus | null): Promise<Array<CompanyDataRequestPublic>>;
    adminListCredentialClaims(status: CredentialClaimStatus | null): Promise<Array<CredentialClaimPublic>>;
    adminListUsers(): Promise<Array<UserProfilePublic>>;
    adminReviewCompanyRequest(id: CompanyRequestId, approve: boolean, note: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminReviewContribution(req: ReviewRequest): Promise<ContributionPublic>;
    adminReviewCredentialClaim(claimId: CredentialClaimId, approve: boolean, note: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetMessagingKey(key: string, value: string): Promise<void>;
    adminSetUserSuspended(userId: UserId, suspended: boolean): Promise<void>;
    adminUpdateCompanyStatus(companyId: CompanyId, status: CompanyProfileStatus): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminUpdateRewardConfig(config: RewardConfigPublic): Promise<void>;
    adminUpsertCategory(req: UpsertCategoryRequest): Promise<CategoryPublic>;
    appendToSession(sessionId: string, encryptedPayload: string, payloadHash: string): Promise<SessionView>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelAiTwinSubscription(subscriptionId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    cancelSubscription(subscriptionType: SubscriptionType): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    cancelVaultSubscription(): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    confirmCheckoutSession(sessionId: string, subscriptionType: SubscriptionType, subscriptionRef: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createCheckoutSession(req: CheckoutRequest): Promise<CheckoutSessionResult>;
    createCoachProfile(displayName: string, specialty: string, bio: string, monthlyFee: bigint): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createPortalSession(returnUrl: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createPrivateSession(coachId: Principal, encryptedPayload: string, payloadHash: string, publicKeyHint: string): Promise<SessionView>;
    createVaultEntry(encryptedData: string, dataHash: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    declineLeaseOffer(offerId: LeaseOfferId): Promise<void>;
    deleteVaultEntry(entryId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    downloadInvoice(invoiceId: CompanyInvoiceId): Promise<CompanyInvoicePublic | null>;
    exportUserData(startDate: bigint | null, endDate: bigint | null, category: string | null): Promise<DataExportResponse>;
    getBillingHistoryForUser(userId: UserId): Promise<Array<BillingRecord>>;
    getCallerUserProfile(): Promise<UserProfilePublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCoachEarnings(coachId: UserId): Promise<CoachEarnings>;
    getCompanyDashboard(): Promise<CompanyDashboard>;
    getCompanyInvoices(): Promise<Array<CompanyInvoicePublic>>;
    getCompanyLeaseStats(requestId: CompanyRequestId): Promise<CompanyLeaseStatsPublic | null>;
    getContribution(id: ContributionId): Promise<ContributionPublic | null>;
    getExpiringCredentials(): Promise<Array<VerifiedCredentialPublic__1>>;
    getLeaderboard(period: LeaderboardPeriod, limit: bigint): Promise<Array<LeaderboardEntry>>;
    getMyActiveLeases(): Promise<Array<UserDataLeaseAcceptancePublic>>;
    getMyAiTwinSubscriptions(): Promise<Array<AiTwinSubscriptionPublic>>;
    getMyBillingHistory(): Promise<Array<BillingRecord>>;
    getMyClients(): Promise<Array<CoachClientRelationshipPublic>>;
    getMyCompanyProfile(): Promise<CompanyProfilePublic | null>;
    getMyContributions(): Promise<Array<ContributionPublic>>;
    getMyCredentialClaims(): Promise<Array<CredentialClaimPublic>>;
    getMyLeaseAcceptances(): Promise<Array<UserDataLeaseAcceptancePublic>>;
    getMyPaymentMethod(): Promise<StripeCustomerPublic | null>;
    getMyPrivateSessions(): Promise<Array<SessionView>>;
    getMySharedCredentials(): Promise<Array<CredentialShareRecord>>;
    getMyVaultEntries(): Promise<Array<VaultEntryPublic>>;
    getMyVaultSubscription(): Promise<VaultSubscriptionPublic | null>;
    getMyVerifiedCredentials(): Promise<Array<VerifiedCredentialPublic__1>>;
    getPlatformMessaging(): Promise<Array<[string, string]>>;
    getPlatformRevenue(): Promise<PlatformRevenue>;
    getPlatformStats(): Promise<PlatformStats>;
    getPublicCredential(credentialId: CredentialId, holderPrincipalText: string): Promise<PublicCredentialView | null>;
    getPublicProfile(userId: UserId): Promise<PublicProfile | null>;
    getRewardConfig(): Promise<RewardConfigPublic>;
    getSessionKeys(sessionId: string): Promise<Array<SessionKey>>;
    getStripeSessionStatus(sessionId: string): Promise<{
        __kind__: "ok";
        ok: StripeSessionStatus;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getUserRating(userId: UserId): Promise<UserRatingSummary>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listActiveCoachProfiles(): Promise<Array<CoachProfilePublic>>;
    listActiveLeaseOffers(): Promise<Array<LeaseOfferPublic>>;
    listAvailableCredentialTypes(): Promise<Array<string>>;
    listCategories(): Promise<Array<CategoryPublic>>;
    processStripeWebhook(payload: string, _signature: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    rateUser(userId: UserId, stars: bigint): Promise<{
        __kind__: "ok";
        ok: RatingId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerCompany(companyName: string, contactEmail: string, industry: string, website: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerProfile(req: RegisterRequest): Promise<UserProfilePublic>;
    removeClientFromCoach(clientId: UserId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    renewCredential(credentialId: CredentialId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    requestLeaseRenewal(originalRequestId: CompanyRequestId, updatedCompanyName: string | null, updatedDataTypes: Array<string> | null, updatedMonthlyPriceCredits: bigint | null, updatedDurationDays: bigint | null, updatedDescription: string | null, updatedTargetCohortSize: bigint | null, updatedCompensationPerUser: bigint | null, updatedPrivacyAssuranceStatement: string | null, updatedUseCase: string | null, updatedRequestedDataTypes: Array<string> | null): Promise<{
        __kind__: "ok";
        ok: CompanyRequestId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    revokeCredentialShare(credentialId: CredentialId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    savePaymentMethod(stripeCustomerId: string, stripeSubscriptionId: string, last4: string, brand: string, expMonth: bigint, expYear: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setStripeConfiguration(secretKey: string, allowedCountries: Array<string>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    shareCredential(credentialId: CredentialId): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    storeCredentialProof(claimId: CredentialClaimId, proofHash: string): Promise<{
        __kind__: "ok";
        ok: CredentialId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitCompanyLeaseRequest(companyName: string, dataTypes: Array<string>, monthlyPriceCredits: bigint, durationDays: bigint, description: string, targetCohortSize: bigint, compensationPerUser: bigint, privacyAssuranceStatement: string, useCase: string, requestedDataTypes: Array<string>): Promise<{
        __kind__: "ok";
        ok: CompanyRequestId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitCompanyRequest(companyName: string, dataTypes: Array<string>, monthlyPriceCredits: bigint, durationDays: bigint, description: string): Promise<{
        __kind__: "ok";
        ok: CompanyRequestId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitContribution(req: SubmitRequest): Promise<ContributionPublic>;
    submitCredentialClaim(credentialType: CredentialType, userStatement: string): Promise<{
        __kind__: "ok";
        ok: CredentialClaimId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    subscribeToAiTwin(coachId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    subscribeToVault(vaultType: VaultType): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCallerProfile(req: UpdateProfileRequest): Promise<UserProfilePublic>;
    verifySessionIntegrity(sessionId: string, providedHash: string): Promise<boolean>;
    verifyUserCredential(userId: UserId, credentialType: CredentialType): Promise<boolean>;
}
