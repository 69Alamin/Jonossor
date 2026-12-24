import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { useT } from "./useTranslation";
export function useDistricts() {
  return useQuery({
    queryKey: ["districts"],
    queryFn: ({ signal }) => api("/api/meta/districts", { signal }),
  });
}
export function useIssueTypes() {
  return useQuery({
    queryKey: ["types"],
    queryFn: ({ signal }) =>
      api("/api/meta/issue-types", {
        signal,
      }),
  });
}
export function useDistrictLabel() {
  const { lang } = useT();
  const { data } = useDistricts();
  return (value) => {
    const d = data?.find((x) => x.value === value || x.bn === value);
    return d ? (lang === "bn" ? d.bn : d.en) : value;
  };
}
