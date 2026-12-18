export const outcomes = [
  { v: '42', l: 'production AI systems shipped' },
  { v: '18M+', l: 'requests served every month' },
  { v: '99.95%', l: 'uptime across managed systems' },
  { v: '4.2 wks', l: 'median time to first pilot' },
];
export const architectures = [
  {
    id: 'support', label: 'Support Copilot',
    title: 'Answers in seconds, grounded in your help centre',
    desc: 'Retrieves from tickets, docs, and policies, drafts a cited reply, and only escalates when confidence is low. Your team approves, edits, or sends.',
    steps: ['Customer message', 'Hybrid retrieval', 'Reasoning + citations', 'Human approval', 'Eval on every reply'],
    metrics: [['-68%', 'first response time'], ['91%', 'drafts sent unedited'], ['24/7', 'coverage in 2 languages']],
  },
  {
    id: 'knowledge', label: 'Knowledge Search',
    title: 'Every document your company owns, finally findable',
    desc: 'Contracts, SOPs, decks, and wikis become one permission-aware search that answers with sources instead of ten blue links.',
    steps: ['Question', 'Permission filter', 'Vector + keyword search', 'Cited answer', 'Feedback loop'],
    metrics: [['11 hrs → 18 min', 'contract review'], ['96.4%', 'extraction accuracy'], ['40k+', 'documents indexed']],
  },
  {
    id: 'ops', label: 'Operations Agent',
    title: 'An agent that does the busywork across your tools',
    desc: 'Reads inboxes, updates the CRM, chases approvals, and files reports, with an audit trail and a human checkpoint on anything irreversible.',
    steps: ['Trigger', 'Plan', 'Tool calls', 'Approval gate', 'Audit log'],
    metrics: [['71%', 'tasks fully automated'], ['<800ms', 'median response'], ['100%', 'actions logged']],
  },
];
export const process = [
  { n: '01', t: 'Discover', time: 'Week 1', d: 'We map the workflow, test your hardest cases on real data, and give you a go or no-go with numbers.' },
  { n: '02', t: 'Prototype', time: 'Weeks 2 to 3', d: 'A working system measured against an eval set from day one. Accuracy, latency, and cost on the table.' },
  { n: '03', t: 'Launch', time: 'Weeks 4 to 10', d: 'Hardening, permissions, observability, and staged rollout inside your cloud and your stack.' },
  { n: '04', t: 'Evolve', time: 'Ongoing', d: 'Drift monitoring, failure reviews, and model upgrades, re-measured against the same evals.' },
];
export const plans = [
  { name: 'Sprint', price: 'from $7,500', unit: '2 weeks, fixed', d: 'Prove the idea before you fund the build.', features: ['Hard-case testing on your data', 'Eval set you keep', 'Architecture and cost model', 'Go / no-go verdict'], featured: false },
  { name: 'Build', price: 'from $35,000', unit: '6 to 12 weeks, fixed scope', d: 'A production system, integrated and measured.', features: ['Everything in Sprint', 'Production deployment', 'Guardrails and observability', 'Handover and documentation'], featured: true },
  { name: 'Partner', price: 'from $12,000/mo', unit: 'pause anytime', d: 'A senior AI team inside your roadmap.', features: ['2 senior engineers plus lead', 'Weekly eval and cost reports', 'Roadmap ownership', 'No lock-in'], featured: false },
];
export const faqs = [
  { q: 'Which models do you use?', a: 'We are model-agnostic: OpenAI, Anthropic, Gemini, and open-weight models like Llama and Qwen. We choose per task using your evals, latency budget, data rules, and cost per request, and we architect so you can switch.' },
  { q: 'How do you control hallucinations?', a: 'Grounded retrieval with citations, structured outputs, confidence thresholds, human review on high-stakes actions, and an eval suite that runs on every change. We engineer the error rate down and make failures visible.' },
  { q: 'Is our data safe?', a: 'Your data stays in your cloud wherever possible. VPC and on-prem options, PII redaction, role-based access to sources, and zero-retention provider terms.' },
  { q: 'How fast can we launch?', a: 'A measured pilot typically goes live in 3 to 4 weeks. A hardened production system usually takes 6 to 12 weeks depending on integrations and compliance.' },
  { q: 'Do you work with our in-house team?', a: 'Yes. We pair with your engineers, work in your repo, and document decisions as we go. The goal is a system your team can run without us.' },
];
export const stack = ['OpenAI','Anthropic','Gemini','Llama','PyTorch','LangGraph','pgvector','Qdrant','vLLM','FastAPI','Rust','TypeScript'];
