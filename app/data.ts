export const site = {
  "domain": "OutsourcedLabor.com",
  "slug": "outsourcedlabor",
  "brand": "Outsourced Labor",
  "primary": "outsourced labor",
  "audience": "owners comparing Philippines staffing models for recurring business work",
  "angle": "role scoping, plan controls, training, labor mix, and quality checks",
  "style": "Industrial staffing board",
  "dark": "#18181b",
  "color": "#52525b",
  "accent": "#f97316",
  "heroImage": "/filipino-operations-specialist.svg",
  "serviceImage": "/filipino-operations-specialist.svg",
  "alt": "illustrated operations specialist working at a desk with a task board",
  "badge": "Labor model"
} as const;
export const services = [
  {
    "slug": "operations-support",
    "title": "Operations Support",
    "desc": "Operations support with Filipino talent, clear SOPs, weekly review, and measurable handoffs.",
    "bestTasks": ["order updates and vendor follow-up", "daily task boards and status notes", "SOP cleanup from recorded work", "simple research and list building"],
    "qualityControls": ["daily done list with links", "weekly owner scorecard", "approval rules for refunds, spend, and customer promises"],
    "firstWeek": ["share five real examples", "limit tool access to the first task lane", "review output each day before adding more work"],
    "faqs": [
      { "q": "What operations work should Filipino talent handle first?", "a": "Start with repeat work that already has examples, such as updates, lists, checklists, and vendor follow-up." },
      { "q": "Who should own process changes?", "a": "Keep process decisions with a manager. The Filipino staff member can suggest fixes, but an owner should approve changes." }
    ]
  },
  {
    "slug": "customer-support",
    "title": "Customer Support",
    "desc": "Customer support with Filipino talent, clear SOPs, weekly review, and measurable handoffs.",
    "bestTasks": ["ticket triage and tagging", "saved-reply support for common questions", "order status updates", "call notes and follow-up tasks"],
    "qualityControls": ["sample replies before live sending", "response-time and CSAT review", "clear escalation list for refunds or angry customers"],
    "firstWeek": ["train on the top 20 questions", "start with draft replies", "review ten real tickets together"],
    "faqs": [
      { "q": "Can Filipino support talent answer customers directly?", "a": "Yes, after training. Start with drafts or low-risk replies, then open live responses once quality is steady." },
      { "q": "What should stay with the business owner?", "a": "Refund decisions, policy exceptions, angry VIP customers, and anything that can change the customer relationship." }
    ]
  },
  {
    "slug": "admin-support",
    "title": "Admin Support",
    "desc": "Admin support with Filipino talent, clear SOPs, weekly review, and measurable handoffs.",
    "bestTasks": ["calendar cleanup and scheduling", "inbox sorting", "document formatting", "CRM updates and data cleanup"],
    "qualityControls": ["access only to needed folders", "daily admin log", "manager approval before sending sensitive messages"],
    "firstWeek": ["record the current admin process", "hand over one inbox or calendar lane", "check mistakes daily and update the SOP"],
    "faqs": [
      { "q": "Is admin support a good first role for Filipino talent?", "a": "Often, yes. It works best when the tasks repeat and the owner can show examples of good work." },
      { "q": "How much access should an admin assistant get?", "a": "Give the smallest access that lets the work get done. Add more only after the first tasks are stable." }
    ]
  },
  {
    "slug": "reporting-and-qa",
    "title": "Reporting and QA",
    "desc": "Reporting and QA with Filipino talent, clear SOPs, weekly review, and measurable handoffs.",
    "bestTasks": ["weekly KPI updates", "sample checks on tickets or orders", "spreadsheet cleanup", "manager-ready summary notes"],
    "qualityControls": ["source links for every number", "sample-size notes", "red flag list for odd data", "second check before reports go to clients"],
    "firstWeek": ["pick one weekly report", "define the source of truth", "compare the first report against a manager version"],
    "faqs": [
      { "q": "Can Filipino staff own QA reporting?", "a": "They can prepare and check reports. A manager should still own the final business decision." },
      { "q": "What makes QA handoff safe?", "a": "Use source links, a scorecard, and a clear list of issues that must be escalated." }
    ]
  }
] as const;
export const blogPosts = [
  {
    "slug": "philippines-virtual-assistant-cost-planning",
    "title": "How to Plan the Cost of a Philippines Virtual Assistant",
    "excerpt": "A practical buyer guide to virtual assistant cost planning with clear ownership, examples, controls, and a reviewable handoff.",
    "minutes": 11
  },
  {
    "slug": "outsourced-labor-planning",
    "title": "How to plan a Filipino staffing role",
    "excerpt": "Build a clear role scope, access plan, review routine, and first-week test before you hire.",
    "minutes": 10
  }
];

export const blogDetails = {
  "outsourced-labor-planning": {
    "updated": "2026-09-04",
    "serviceHandoff": {
      "href": "/services/vendor-coordination",
      "label": "vendor coordination support",
      "copy": "If your vendor follow-ups have clear records, due dates, and escalation rules but still need a steady work lane,"
    },
    "takeaways": [
      "Choose one repeatable work lane, not a loose list of everything you want gone.",
      "Write down who approves money, policy changes, customer promises, and access requests.",
      "Test the role with real examples and a short review loop before adding more work."
    ],
    "fitRows": [
      {
        "signal": "Good first work",
        "example": "Order updates, inbox sorting, CRM cleanup, report prep",
        "reason": "The output is easy to show and check"
      },
      {
        "signal": "Needs more planning",
        "example": "Refund approval, pricing changes, legal replies, final payroll",
        "reason": "A mistake can change money, policy, or risk"
      },
      {
        "signal": "Poor first handoff",
        "example": "Fix our operations or own the whole department",
        "reason": "The goal and decision limits are not clear"
      }
    ],
    "sections": [
      {
        "heading": "Start with a work lane, not a job title",
        "paragraphs": [
          "A title such as virtual assistant or operations specialist does not tell a worker what to do on Tuesday morning. Start with one lane of work that repeats. Customer ticket triage, order updates, calendar changes, CRM cleanup, and weekly report prep are easier to scope because you can point to a finished record.",
          "Gather five real examples from the last month. Mark what good work looks like, where the source data lives, and which cases needed a manager. If you cannot find examples, the process may still live in the owner's head. Record the work before hiring someone to run it.",
          "Keep the first scope narrow enough to review each day. Ten well-defined tasks are more useful than a page of broad duties. The worker should know where work arrives, what they may change, where they record the result, and when they must stop and ask."
        ]
      },
      {
        "heading": "Draw the decision line",
        "paragraphs": [
          "Filipino staff can prepare work without owning every decision. A customer support specialist may draft a reply but need approval for a large refund. An admin specialist may prepare an invoice list but should not change bank details. A reporting specialist may flag an odd number while a manager decides what it means for the business.",
          "Write these limits in plain words. Use two columns: the worker can do this, and a manager must approve this. Cover spending, customer promises, policy exceptions, account access, file deletion, public posts, and sensitive data. Add the name or role of the person who answers an escalation.",
          "Worker classification also needs a real review. The IRS says the label in a contract does not decide whether someone is an employee or an independent contractor. The working relationship and the level of control matter. Ask a qualified adviser about your setup rather than copying a contract from another business."
        ]
      },
      {
        "heading": "Plan access before the start date",
        "paragraphs": [
          "List every tool the role needs. Then remove anything that is only convenient. Create a named account for the worker instead of sharing an owner's login. Turn on multifactor authentication where the tool supports it. CISA recommends MFA because a stolen password alone is then not enough to enter the account.",
          "Start with the smallest useful permission. A support worker may need to read orders but not issue refunds. A report preparer may need a read-only data view rather than an admin account. Keep a simple access sheet with the tool, account owner, permission level, approval date, and offboarding step.",
          "NIST's Cybersecurity Framework 2.0 gives small and large organizations a common way to think about cyber risk. You do not need to turn a first hire into a security project, but you should know who owns access, how activity is reviewed, and how accounts are removed when work ends."
        ]
      },
      {
        "heading": "Use a five-day launch test",
        "paragraphs": [
          "Day one is for tools, examples, and one practice task. On day two, the worker completes a small batch while a manager checks every item. Days three and four repeat the work with fewer prompts. On day five, review errors, questions, speed, and any cases that crossed the decision line.",
          "Do not score the worker on output count alone. Check whether records are complete, links point to the right source, customer language matches your policy, and escalations arrived early enough to help. One short daily note can show work completed, blocked items, mistakes found, and questions for tomorrow.",
          "At the end of the week, choose one of three paths: keep the scope as it is, fix the instructions and test again, or stop the handoff. Add more tasks only when the first lane is steady. This keeps a weak process from spreading across more tools and customers."
        ]
      }
    ],
    "brief": [
      "Role goal: Keep the order update queue current by 3 p.m. each business day.",
      "Work source: New items in the shared order board.",
      "Done means: Status checked, customer note drafted, source link saved, next action dated.",
      "Worker may decide: Tags, standard status wording, and follow-up date from the SOP.",
      "Manager approves: Refunds, rush fees, policy exceptions, and promises outside the SOP.",
      "Daily report: Completed items, blocked items, errors found, and questions."
    ],
    "faqs": [
      {
        "q": "How many tasks should the first role include?",
        "a": "Use a small set that fits one work lane. The exact count matters less than having examples, a clear finish point, and enough manager time to review the work."
      },
      {
        "q": "Should I hire a generalist or a specialist?",
        "a": "Choose based on the first work lane. A generalist can handle related admin tasks. Work that needs a specific tool, license, or technical judgment may need a specialist."
      },
      {
        "q": "Who should train Filipino staff?",
        "a": "The person who knows the current work should lead the first examples. A manager should own approval rules even if another team member records the SOP."
      },
      {
        "q": "When can I add more responsibilities?",
        "a": "Add work after the first lane is accurate, access is controlled, and the review routine catches problems. Expand one related task group at a time."
      }
    ],
    "sources": [
      {
        "name": "IRS: Independent Contractor Defined",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined",
        "note": "Worker classification depends on the facts of the relationship rather than the contract label alone."
      },
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "A risk-management reference for access, oversight, and response planning."
      },
      {
        "name": "CISA: Require Multifactor Authentication",
        "url": "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/require-multifactor-authentication",
        "note": "Plain guidance for adding another layer of account protection."
      },
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance on hiring duties and employee management."
      }
    ]
  },
  "philippines-outsourced-order-reconciliation": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep outsourced order reconciliation tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define order reconciliation around the real work",
        "paragraphs": [
          "Start with outsourced order reconciliation as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the outsourced order reconciliation lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-chargeback-evidence-packet-checklist-for-a-delegated-billing-desk",
      "create-a-lost-parcel-tracer-checklist-for-a-delegated-logistics-desk",
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk"
    ]
  },
  "filipino-support-sla-expectations": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep support service expectations tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define support expectations around the real work",
        "paragraphs": [
          "Start with support service expectations as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the support service expectations lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "create-a-lost-parcel-tracer-checklist-for-a-delegated-logistics-desk",
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk",
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk"
    ]
  },
  "outsourced-labor-knowledge-base-audit": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep a knowledge base audit tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define knowledge base audit around the real work",
        "paragraphs": [
          "Start with a knowledge base audit as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the a knowledge base audit lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "A practical reference for identifying and managing access and operational risk."
      }
    ],
    "related": [
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk",
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk",
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist"
    ]
  },
  "philippines-admin-file-naming": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep admin file naming rules tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define file naming around the real work",
        "paragraphs": [
          "Start with admin file naming rules as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the admin file naming rules lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "A practical reference for identifying and managing access and operational risk."
      }
    ],
    "related": [
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk",
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist",
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue"
    ]
  },
  "filipino-ecommerce-shipping-status": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep ecommerce shipping status updates tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define shipping status around the real work",
        "paragraphs": [
          "Start with ecommerce shipping status updates as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the ecommerce shipping status updates lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist",
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue",
      "build-a-rework-log-for-a-delegated-order-processing-team"
    ]
  },
  "outsourced-labor-manager-review-notes": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep manager review notes tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define manager review notes around the real work",
        "paragraphs": [
          "Start with manager review notes as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the manager review notes lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue",
      "build-a-rework-log-for-a-delegated-order-processing-team",
      "create-an-end-of-day-handover-note-for-a-philippines-support-team"
    ]
  },
  "philippines-remote-staff-timezone-planning": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep remote staff time-zone planning tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define time-zone planning around the real work",
        "paragraphs": [
          "Start with remote staff time-zone planning as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the remote staff time-zone planning lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-rework-log-for-a-delegated-order-processing-team",
      "create-an-end-of-day-handover-note-for-a-philippines-support-team",
      "set-a-client-approved-tone-guide-for-a-delegated-inbox"
    ]
  },
  "filipino-bookkeeping-receipt-index": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep bookkeeping receipt indexing tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define receipt indexing around the real work",
        "paragraphs": [
          "Start with bookkeeping receipt indexing as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the bookkeeping receipt indexing lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "IRS: Independent Contractor Defined",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined",
        "note": "Worker classification depends on the facts of the working relationship."
      }
    ],
    "related": [
      "create-an-end-of-day-handover-note-for-a-philippines-support-team",
      "set-a-client-approved-tone-guide-for-a-delegated-inbox",
      "set-an-access-review-cadence-for-contractor-accounts-on-client-systems"
    ]
  },
  "outsourced-labor-work-handoff-template": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep a work handoff template tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define handoff templates around the real work",
        "paragraphs": [
          "Start with a work handoff template as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the a work handoff template lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "set-a-client-approved-tone-guide-for-a-delegated-inbox",
      "set-an-access-review-cadence-for-contractor-accounts-on-client-systems",
      "add-a-second-verification-step-to-customer-address-changes-in-a-delegated-order-desk"
    ]
  },
  "philippines-crm-contact-deduplication": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep CRM contact deduplication tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define contact deduplication around the real work",
        "paragraphs": [
          "Start with CRM contact deduplication as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the CRM contact deduplication lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "A practical reference for identifying and managing access and operational risk."
      }
    ],
    "related": [
      "set-an-access-review-cadence-for-contractor-accounts-on-client-systems",
      "add-a-second-verification-step-to-customer-address-changes-in-a-delegated-order-desk",
      "build-a-peer-review-rotation-for-a-small-offshore-quality-team"
    ]
  },
  "filipino-admin-approval-tracker": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep an admin approval tracker tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define approval tracking around the real work",
        "paragraphs": [
          "Start with an admin approval tracker as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the an admin approval tracker lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "add-a-second-verification-step-to-customer-address-changes-in-a-delegated-order-desk",
      "build-a-peer-review-rotation-for-a-small-offshore-quality-team",
      "create-a-system-outage-pause-log-for-a-delegated-support-queue"
    ]
  },
  "outsourced-labor-customer-commitment-log": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep a customer commitment log tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define commitment logs around the real work",
        "paragraphs": [
          "Start with a customer commitment log as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the a customer commitment log lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-peer-review-rotation-for-a-small-offshore-quality-team",
      "create-a-system-outage-pause-log-for-a-delegated-support-queue",
      "set-a-shared-drive-file-naming-standard-for-a-philippines-operations-team"
    ]
  },
  "philippines-vendor-onboarding-support": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep vendor onboarding support tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define vendor onboarding around the real work",
        "paragraphs": [
          "Start with vendor onboarding support as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the vendor onboarding support lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "create-a-system-outage-pause-log-for-a-delegated-support-queue",
      "set-a-shared-drive-file-naming-standard-for-a-philippines-operations-team",
      "write-a-knowledge-article-retirement-rule-for-a-delegated-support-team"
    ]
  },
  "filipino-calendar-conflict-review": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep calendar conflict review tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define calendar conflicts around the real work",
        "paragraphs": [
          "Start with calendar conflict review as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the calendar conflict review lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "set-a-shared-drive-file-naming-standard-for-a-philippines-operations-team",
      "write-a-knowledge-article-retirement-rule-for-a-delegated-support-team",
      "build-a-password-reset-request-record-for-a-delegated-service-desk"
    ]
  },
  "outsourced-labor-blocked-task-review": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep blocked task review tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define blocked task review around the real work",
        "paragraphs": [
          "Start with blocked task review as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the blocked task review lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-chargeback-evidence-packet-checklist-for-a-delegated-billing-desk",
      "create-a-lost-parcel-tracer-checklist-for-a-delegated-logistics-desk",
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk"
    ]
  },
  "philippines-support-refund-evidence": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep support refund evidence tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define refund evidence around the real work",
        "paragraphs": [
          "Start with support refund evidence as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the support refund evidence lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "create-a-lost-parcel-tracer-checklist-for-a-delegated-logistics-desk",
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk",
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk"
    ]
  },
  "filipino-operations-incident-notes": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep operations incident notes tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define incident notes around the real work",
        "paragraphs": [
          "Start with operations incident notes as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the operations incident notes lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "A practical reference for identifying and managing access and operational risk."
      }
    ],
    "related": [
      "set-a-call-recording-consent-reminder-for-a-delegated-phone-support-desk",
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk",
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist"
    ]
  },
  "outsourced-labor-permission-change-log": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep a permission change log tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define permission changes around the real work",
        "paragraphs": [
          "Start with a permission change log as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the a permission change log lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "CISA: Require Multifactor Authentication",
        "url": "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/require-multifactor-authentication",
        "note": "Guidance for adding an extra layer of account protection."
      }
    ],
    "related": [
      "set-a-duplicate-shipment-check-for-a-delegated-fulfillment-desk",
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist",
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue"
    ]
  },
  "philippines-admin-payment-support-boundaries": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep admin payment support boundaries tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define payment support around the real work",
        "paragraphs": [
          "Start with admin payment support boundaries as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the admin payment support boundaries lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "set-a-thirty-day-quality-gate-for-a-new-outsourced-specialist",
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue",
      "build-a-rework-log-for-a-delegated-order-processing-team"
    ]
  },
  "filipino-customer-complaint-triage": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep customer complaint triage tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define complaint triage around the real work",
        "paragraphs": [
          "Start with customer complaint triage as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the customer complaint triage lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-daily-reconciliation-between-a-help-desk-and-a-billing-queue",
      "build-a-rework-log-for-a-delegated-order-processing-team",
      "create-an-end-of-day-handover-note-for-a-philippines-support-team"
    ]
  },
  "outsourced-labor-role-expansion-test": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep a role expansion test tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define role expansion around the real work",
        "paragraphs": [
          "Start with a role expansion test as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the a role expansion test lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "build-a-rework-log-for-a-delegated-order-processing-team",
      "create-an-end-of-day-handover-note-for-a-philippines-support-team",
      "set-a-client-approved-tone-guide-for-a-delegated-inbox"
    ]
  },
  "philippines-remote-staff-holiday-coverage": {
    "updated": "2026-08-13",
    "takeaways": [
      "Keep remote staff holiday coverage tied to a visible business result.",
      "Separate preparation from decisions involving money, policy, access, or customer promises.",
      "Use a named owner when a case needs review."
    ],
    "fitRows": [
      {
        "signal": "Good first scope",
        "example": "Repeatable records, updates, checks, or drafts",
        "reason": "The finished output is visible and easy to sample"
      },
      {
        "signal": "Needs approval",
        "example": "Money, policy exceptions, sensitive data, or promises",
        "reason": "A manager must retain the decision"
      },
      {
        "signal": "Not ready",
        "example": "A broad function without examples or a clear queue",
        "reason": "The scope cannot be trained or measured"
      }
    ],
    "sections": [
      {
        "heading": "Define holiday coverage around the real work",
        "paragraphs": [
          "Start with remote staff holiday coverage as one bounded lane. Name the input, the finished record, and the decision that remains with the manager. The person doing the work should know when an item is complete.",
          "Use recent examples that include ordinary cases and exceptions. Mark which facts came from the source, which fields need checking, and what a useful handoff contains. This makes the role easier to explain and review.",
          "Pilot a small set of items. Check completeness and judgment before increasing volume. Fast work that creates rework is not dependable support."
        ]
      },
      {
        "heading": "Protect decisions and information",
        "paragraphs": [
          "Let staff prepare, organize, draft, and flag work inside the agreed scope. Keep approvals for refunds, payments, policy exceptions, access changes, deletions, and unusual customer commitments with a named owner.",
          "Use individual accounts and the smallest permission that works. Record what the role can see, what it can change, who approved it, and what happens when the assignment changes.",
          "Give blocked work a clear escalation path. Include the source, question, deadline, and person who can decide so an exception does not sit silently."
        ]
      },
      {
        "heading": "Review the signal that matters",
        "paragraphs": [
          "Choose measures that fit the lane: accuracy, completeness, timeliness, source quality, or customer clarity. Explain what the measure does not prove so one number is not mistaken for overall performance.",
          "Review a few examples with the worker and manager together. Keep one strong example, one correction, and one instruction change. That small record improves the next handoff.",
          "After the pilot, keep the scope, revise the instructions and retest, or stop the lane. Expand only when quality and ownership are holding."
        ]
      }
    ],
    "brief": [
      "Role goal: Complete the remote staff holiday coverage lane by the agreed cutoff.",
      "Work source: The named inbox, board, report, or system supplied by the manager.",
      "Done means: Required fields are complete, supporting evidence is linked, and the next action is dated.",
      "Worker may decide: Standard formatting, tags, and steps listed in the approved instructions.",
      "Manager approves: Exceptions involving money, policy, access, deletion, or customer promises.",
      "Handoff note: Completed items, blocked items, questions, and patterns worth reviewing."
    ],
    "faqs": [
      {
        "q": "What should the first review cover?",
        "a": "Check whether examples were followed, evidence is traceable, the record is complete, and exceptions reached the right owner."
      },
      {
        "q": "When should a worker pause?",
        "a": "Pause when the source is missing, the request crosses an approval boundary, or the instruction does not cover the case."
      },
      {
        "q": "When can the scope expand?",
        "a": "Expand after the first lane is accurate, access is appropriate, and review catches exceptions early."
      }
    ],
    "sources": [
      {
        "name": "SBA: Hire and Manage Employees",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Small-business guidance for hiring, managing, and setting expectations."
      }
    ],
    "related": [
      "create-an-end-of-day-handover-note-for-a-philippines-support-team",
      "set-a-client-approved-tone-guide-for-a-delegated-inbox",
      "set-an-access-review-cadence-for-contractor-accounts-on-client-systems"
    ]
  }
};

export const stats = [{label:'First work lane',value:'One queue',note:'a visible input and finish line make review easier'},{label:'Pilot review',value:'Daily',note:'reduce checks only after the work is steady'},{label:'Decision line',value:'Written',note:'money, policy, access, and customer promises stay controlled'}] as const;

export const staffingOffer = {
  partner: 'a Philippines staffing partner',
  promise: 'Get a staffing plan for Filipino talent built around the work you need removed from your plate.',
  fit: [
    'business owners who need reliable Filipino talent but do not want to screen alone',
    'teams that want trained Philippines-based support, backup coverage, and a clear manager path',
    'companies that need Filipino talent for admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'role planning call to turn your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'managed support so quality, attendance, and replacement questions do not sit only on the owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'We turn messy tasks into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the staff', body: 'A staffing partner can match Filipino talent to the work, schedule, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and stronger delegation without guessing.' },
] as const;

export const staffingFitNote = 'Every plan depends on the role, schedule, skills, tools, and management needs. Send the details and we can route the request to a partner that sources talent only in the Philippines.';
