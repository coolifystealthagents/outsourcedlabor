const photos = [
  {"src": "/section-images/D-OFFICE-019.webp", "alt": "Assistant at a computer"},
  {"src": "/section-images/D-OFFICE-017.webp", "alt": "Assistant reviewing paperwork"},
  {"src": "/section-images/D-OFFICE-021.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-OFFICE-018.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-I33-001.webp", "alt": "Recruiter interviewing a candidate by video"},
  {"src": "/section-images/D-OFFICE-022.webp", "alt": "Assistant reviewing paperwork"},
  {"src": "/section-images/D-OFFICE-015.webp", "alt": "Assistant taking notes"},
  {"src": "/section-images/D-OFFICE-016.webp", "alt": "Assistant handling a call"},
  {"src": "/section-images/D-OFFICE-020.webp", "alt": "Assistant in a team discussion"},
];

const sections: Record<string, number[]> = {
  "account-mapping-service": [0, 1],
  "buying-signal-monitoring": [2, 1],
  "crm-data-stewardship": [3, 1],
  "sales-list-cleaning-and-suppression": [4, 1],
  "logistics-exception-management": [5, 1],
  "demand-forecasting-support": [1, 0],
  "freight-brokerage-back-office-support": [1, 0],
  "inventory-administration": [6, 1],
  "b2b-account-research": [7, 1],
  "order-operations": [5, 1],
  "logistics-order-processing-outsourcing": [8, 1],
  "vendor-coordination": [1, 0],
  "month-end-ap-close-support": [1, 0],
  "outsourced-bookkeeping-services": [6, 1],
  "accounts-payable-outsourcing-philippines": [2, 1],
  "payroll-reporting-services": [0, 1],
  "vendor-payment-scheduling": [6, 1],
  "vendor-statement-reconciliation": [4, 1],
  "client-success-administrator": [7, 1],
  "customer-database-updating": [2, 1],
  "outsourced-customer-escalation-management-philippines": [0, 1],
  "remote-customer-feedback-analysis-philippines": [8, 1],
  "lead-research-virtual-assistant": [8, 1],
  "operations-dispatch": [4, 1],
  "logistics-dispatch-outsourcing": [7, 1],
  "procurement-follow-up": [3, 1],
  "project-manager-outsourcing": [0, 1],
  "workforce-scheduling": [5, 1],
  "quality-audit-support": [6, 1],
  "remote-procurement-spend-analysis-philippines": [4, 1],
  "remote-product-data-entry-services-philippines": [2, 1],
  "outbound-response-tracking": [3, 1],
  "shipment-tracking-and-status-support": [5, 1],
  "sop-documentation": [7, 1],
  "workforce-reporting": [3, 1],
  "philippines-staffing-recruitment": [8, 1],
};

export function sectionPhoto(slug: string, slot: number) {
  const route = slug.split("/").filter(Boolean).pop() || "";
  const index = sections[route]?.[slot] ?? (slot % photos.length);
  return photos[index] ?? photos[0];
}
