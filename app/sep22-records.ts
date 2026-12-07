export const sep22BlogTopics = [
  ['philippines-virtual-assistant-cost-planning', 'How to Plan the Cost of a Philippines Virtual Assistant', 'virtual assistant cost planning', 'a cost planning worksheet', 'admin-support'],
] as const;

export const sep22BlogPosts = sep22BlogTopics.map(([slug, title, focus]) => ({
  slug, title,
  excerpt: `A practical buyer guide to ${focus} with clear ownership, examples, controls, and a reviewable handoff.`,
  minutes: 11,
}));
