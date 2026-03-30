import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitEnquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      mobile: string;
      address: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      const timestamp = BigInt(Date.now()) * BigInt(1_000_000);
      await actor.submitEnquiry(
        data.name,
        data.mobile,
        data.address,
        timestamp,
      );
    },
  });
}
