import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Types ─────────────────────────────────────────────────────────────

export interface CoachProfile {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  monthlyFee: number;
  rating: number;
  subscriberCount: number;
  avatarInitials: string;
  avatarHue: number;
}

export interface AiTwinSubscription {
  id: string;
  coachId: string;
  coachName: string;
  specialty: string;
  monthlyFee: number;
  startDate: string;
  status: "active" | "cancelled";
}

// ─── Mock data ──────────────────────────────────────────────────────────

const MOCK_COACHES: CoachProfile[] = [
  {
    id: "coach-1",
    name: "Marcus Reeves",
    specialty: "Sales Strategy",
    bio: "Former VP of Sales at Stripe and Salesforce. Built enterprise pipeline frameworks used by 200+ Fortune 500 teams. Specializes in consultative selling, negotiation, and territory expansion.",
    monthlyFee: 50,
    rating: 4.9,
    subscriberCount: 3842,
    avatarInitials: "MR",
    avatarHue: 60,
  },
  {
    id: "coach-2",
    name: "Dr. Priya Nair",
    specialty: "Executive Leadership",
    bio: "CEO coach with 18 years helping C-suite leaders at Google, McKinsey, and high-growth startups navigate complexity, build high-performance cultures, and lead through transformation.",
    monthlyFee: 50,
    rating: 4.8,
    subscriberCount: 2190,
    avatarInitials: "PN",
    avatarHue: 280,
  },
  {
    id: "coach-3",
    name: "Jordan Kwame",
    specialty: "Data Science",
    bio: "Former Principal Data Scientist at Meta and DeepMind. Mentors aspiring ML engineers on career transitions, technical interview prep, and building production-grade ML systems.",
    monthlyFee: 50,
    rating: 4.7,
    subscriberCount: 5617,
    avatarInitials: "JK",
    avatarHue: 190,
  },
  {
    id: "coach-4",
    name: "Sofia Marchetti",
    specialty: "Marketing Growth",
    bio: "Growth architect behind 3 unicorn exits. Expert in product-led growth, lifecycle marketing, and B2B demand generation. Has driven over $2B in revenue through data-driven campaigns.",
    monthlyFee: 50,
    rating: 4.9,
    subscriberCount: 4231,
    avatarInitials: "SM",
    avatarHue: 150,
  },
];

let mockSubscriptions: AiTwinSubscription[] = [];

// ─── Hooks ──────────────────────────────────────────────────────────────

export function useCoachProfiles() {
  return useQuery<CoachProfile[]>({
    queryKey: ["ai-twins", "coaches"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return MOCK_COACHES;
    },
    staleTime: 60_000,
  });
}

export function useMyAiTwinSubscriptions() {
  return useQuery<AiTwinSubscription[]>({
    queryKey: ["ai-twins", "subscriptions"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return mockSubscriptions.filter((s) => s.status === "active");
    },
  });
}

export function useSubscribeAiTwin() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (coachId: string) => {
      await new Promise((r) => setTimeout(r, 600));
      const coach = MOCK_COACHES.find((c) => c.id === coachId);
      if (!coach) throw new Error("Coach not found");
      const existing = mockSubscriptions.find(
        (s) => s.coachId === coachId && s.status === "active",
      );
      if (!existing) {
        mockSubscriptions = [
          ...mockSubscriptions,
          {
            id: `sub-${coachId}-${Date.now()}`,
            coachId: coach.id,
            coachName: coach.name,
            specialty: coach.specialty,
            monthlyFee: coach.monthlyFee,
            startDate: new Date().toISOString(),
            status: "active",
          },
        ];
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ai-twins", "subscriptions"] });
    },
  });
}

export function useCancelAiTwinSubscription() {
  const qc = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (subscriptionId: string) => {
      await new Promise((r) => setTimeout(r, 500));
      mockSubscriptions = mockSubscriptions.map((s) =>
        s.id === subscriptionId ? { ...s, status: "cancelled" } : s,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ai-twins", "subscriptions"] });
    },
  });
}
