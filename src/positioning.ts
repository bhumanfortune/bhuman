export const proofItems: readonly string[] = []; // Add approved case studies or credentials here.
export const legal = {
  name: '[Legal company name]',
  address: '[Registered office address]',
  gst: '[GST number]',
  officer: '[Grievance officer name and contact details]',
  retention: '[Retention period]',
};
export const headline = 'Turn manual work into governed, AI-enabled automation.';
export const subheading = 'We help businesses and enterprise teams build secure Microsoft Power Platform solutions and practical AI assistants, with governance built in from day one.';
export const setu = "Setu means bridge. Small businesses often can't reach the minimum order, larger customer or shared facility that would make them competitive. Bhuman Setu is being built to help nearby businesses pool demand, share spare capacity and exchange surplus, so they can cross those thresholds together.";
export const checklistTitle = 'Free AI and Automation Readiness Checklist';

export const core = {
  'business-automation': {
    name: 'Business Automation',
    tagline: 'Turn scattered requests into managed workflows.',
    outcome: 'Replace spreadsheet and email handoffs with secure, trackable workflows.',
    intro: 'We use Microsoft Power Platform to bring requests, approvals and updates into one workflow. Your team can see who owns each request, what happens next and how to handle exceptions.',
    problems: ['Requests and approvals get lost across inboxes.', 'Teams re-enter information and struggle to see the status of work.', 'Business-critical apps depend on the person who built them.'],
    builds: ['We build Power Apps that let teams submit and track requests.', 'We use Power Automate to route approvals, send reminders and flag exceptions.', 'We build Power BI reports that show where work slows down, using data from systems such as Dataverse or SharePoint.'],
    benefits: ['Teams spend less time retyping information and chasing updates.', 'Managers can trace decisions and spot delays before they affect deadlines.'],
    audience: 'This service suits operations teams and businesses that handle recurring tasks with clear rules, such as purchase approvals or service requests.',
    extraTitle: 'Governance is included',
    extra: ['We plan separate environments for development, testing and production.', 'We set access permissions based on job roles and the sensitivity of the data.', 'We agree on who manages releases, changes and support.', 'We document how to use, maintain and troubleshoot the workflow.'],
  },
  'ai-enablement': {
    name: 'AI Enablement',
    tagline: 'Make practical AI part of daily work.',
    outcome: 'Help teams find trusted answers and handle routine information faster.',
    intro: 'We help you choose a specific task for AI, such as finding a policy or reviewing a document. Together, we decide which information the assistant can use and when a person needs to check its work.',
    problems: ['Employees spend too long finding reliable answers.', 'Promising AI pilots lack a measure of success or a path into everyday work.', 'Teams need guidance on data access and how to handle uncertain answers.'],
    builds: ['We build assistants that answer questions using approved internal documents and link to their sources.', 'We connect Copilot Studio assistants to workflows so employees can act on an answer, such as by submitting a request.', 'We build tools that extract information from documents and flag sensitive or uncertain results for review.'],
    benefits: ['Employees can find answers faster and spend less time rereading documents.', 'Teams can measure accuracy and usage before deciding whether to expand a pilot.'],
    audience: 'This service suits teams that regularly answer the same questions or review similar documents and can assign someone to check the results.',
    extraTitle: 'Our approach',
    extra: ['Choose a business problem and define what success looks like.', 'Check the quality of the data and who can access it.', 'Test a prototype on typical tasks and compare the results with the current process.', 'Keep people responsible for decisions that affect customers or staff.', 'Expand the pilot only if the results justify it.'],
  },
  'delivery-excellence': {
    name: 'Delivery Excellence',
    tagline: 'Give complex projects a clear plan and accountable owners.',
    outcome: 'Make scope, risks, and decisions visible so delivery stays on track.',
    intro: 'We bring project plans, risks and decisions together so everyone can see what is on track, what is blocked and who needs to act next.',
    problems: ['Priorities change without clear decisions on scope.', 'Risks and dependencies surface too late.', 'Stakeholders receive inconsistent updates across teams and vendors.'],
    builds: ['We map milestones, owners and decisions in a shared delivery plan.', 'We set up progress reports and regular reviews that fit how your team works.', 'We track risks and dependencies and agree on who will resolve issues that block delivery.'],
    benefits: ['Project leads can identify risks early and explain how changes affect deadlines.', 'Teams know which tasks they own and who will provide support after launch.'],
    audience: 'This service suits project sponsors, delivery leads and technology teams coordinating work across departments or suppliers.',
  },
} as const;
export type CoreId = keyof typeof core;
export const coreIds = Object.keys(core) as CoreId[];

export const offers = [
  ['AI and Automation Readiness Audit', 'Approx. 1–2 weeks', ['We review your workflows and check whether your data is ready for AI or automation.', 'We rank opportunities by expected benefit, effort and risk.', 'You receive a practical plan for what to try first.']],
  ['Automation Sprint', 'Approx. 4–6 weeks', ['We build a working pilot for one agreed workflow.', 'Your team tests the pilot against the agreed requirements.', 'We hand over the pilot with instructions for using and maintaining it.']],
  ['Governance and Centre of Excellence Setup', 'Approx. 3–6 weeks', ['We define where teams build, test and run solutions and who can access them.', 'We agree on who owns each solution and how changes are approved.', 'Your team receives a guide to managing releases, permissions and support.']],
  ['AI Adoption Workshop', 'Approx. half a day or a full day', ['We lead a workshop around tasks your team performs regularly.', 'Together, we identify promising uses for AI and discuss how to use it responsibly.', 'Your team leaves with a shortlist of tasks to test and a named owner for each.']],
  ['Managed Automation Support', 'Monthly', ['We agree on which automations to support and when help is available.', 'We investigate issues, prioritise fixes and maintain the agreed workflows.', 'You receive a summary of issues, fixes and recommended improvements.']],
] as const;

export const principles = [
  ['Practical', 'We start with a task that costs your team time and agree on how to measure improvement.'],
  ['Governed', 'We define who owns each solution, who can access it and how to maintain it.'],
  ['Transparent', 'We explain what the work includes, what it costs and which decisions need your input.'],
  ['Human-centred', 'We design with the people who do the work and keep them involved in important decisions.'],
] as const;
export const workSteps = [
  ['C · Consulting', 'We work with your team to understand how the business runs and where it gets stuck. Together, we identify the causes of delays, repeated work, or missed opportunities and define what a successful change would look like.'],
  ['A · Advisory', 'We help you decide which opportunities to pursue, what they require, and in what order to tackle them. We weigh expected value, effort, and risk, then recommend a plan with clear priorities, responsibilities, and measures of success.'],
  ['R · Research', 'We investigate open questions in business, AI, and IT. Our research can explore how organisations work, how a technology behaves, or what a new method or product could make possible. We examine existing knowledge, gather evidence, and run experiments where useful. We document what we learn and the questions that remain open.'],
  ['E · Experiment, Explore, Execute and Education', 'We explore possible approaches and run focused experiments to find out what works in practice. When a pilot proves useful, we build and roll out the solution with the right controls. We document how it works and train the people who will use and maintain it.'],
  ['S · Services and Support', 'We help keep your applications, automations, and AI solutions working as your business changes. That can include monitoring, troubleshooting, tuning, and upgrades. We use feedback from the people doing the work to prioritise improvements.'],
] as const;
export const articles = [
  'How to choose your first workflow to automate',
  'What to measure in an AI pilot',
  'Getting your data ready for an AI assistant',
  'A practical guide to Power Platform governance',
  'When to use Power Apps, Power Automate, or both',
  'Designing human review into AI workflows',
  'How to hand over an automation sustainably',
  'When your team is ready to scale a pilot',
];
export const faq = [
  ['Do we need Microsoft 365?', 'It depends on the solution. We review your current licences and identify any additional requirements before proposing work.'],
  ['How do you keep our data safe?', 'We agree on data access, permissions, and appropriate controls with your IT team. We use approved data and document who can access it.'],
  ['How long does it take?', 'The duration depends on scope, access, and testing. The Offers page shows typical durations for fixed-scope work.'],
  ['How does pricing work?', 'We agree on scope, deliverables, and price before work starts. Changes are discussed and agreed separately.'],
  ['Will AI replace our staff?', 'We focus on reducing routine work and helping staff make better decisions. People remain responsible for decisions that require judgement.'],
  ['Can you work with our existing IT team?', 'Yes. We can work within your team’s security, deployment, and support processes.'],
  ['Do you work remotely?', 'Yes. Discovery, delivery, training, and support can be organised remotely.'],
  ['What if we are not ready for AI?', 'We can map the process, address data gaps, or start with straightforward automation.'],
] as const;
