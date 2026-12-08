export const formConfig = {
  visitRequestMode: "inquiry",
  maxMessageLength: 1200,
  minimumHumanFillMs: 1800,
  maximumFormAgeMs: 24 * 60 * 60 * 1000,
  smsConsentRequiredForClientSms: true,
} as const;
