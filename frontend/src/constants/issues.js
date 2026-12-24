export const types = ["CORRUPTION", "CRIME", "FAKE_NEWS", "PUBLIC_SERVICE"];

export const statuses = [
  "PENDING_APPROVAL",
  "REJECTED",
  "REPORTED",
  "UNDER_INVESTIGATION",
  "IN_COURT",
  "RESOLVED",
  "STALLED",
];

export const fields = {
  CORRUPTION: [
    {
      key: "estimatedAmountBdt",
      label: "amount",
      detail: "estimatedAmount",
      kind: "number",
      step: "0.01",
    },
    {
      key: "accusedOrganization",
      label: "organization",
      detail: "organization",
      max: 200,
    },
  ],
  CRIME: [
    { key: "crimeType", label: "crimeType", detail: "crimeType", max: 120 },
    {
      key: "policeCaseNumber",
      label: "policeCaseNumber",
      detail: "policeCaseNumber",
      max: 120,
    },
  ],
  FAKE_NEWS: [
    {
      key: "claimText",
      label: "claimText",
      detail: "claimText",
      kind: "textarea",
    },
    {
      key: "spreadPlatform",
      label: "spreadPlatform",
      detail: "spreadPlatform",
      max: 120,
    },
  ],
  PUBLIC_SERVICE: [
    {
      key: "affectedAuthority",
      label: "authority",
      detail: "authority",
      max: 200,
    },
    {
      key: "affectedPeopleCount",
      label: "affectedPeople",
      detail: "affectedPeople",
      kind: "number",
      step: "1",
    },
  ],
};

export const transitions = {
  REPORTED: ["UNDER_INVESTIGATION", "STALLED"],
  UNDER_INVESTIGATION: ["IN_COURT", "RESOLVED", "STALLED"],
  IN_COURT: ["RESOLVED", "STALLED"],
  STALLED: ["UNDER_INVESTIGATION", "IN_COURT"],
};
