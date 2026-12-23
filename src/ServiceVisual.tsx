import {
  BellRing, Bot, CalendarDays, ClipboardList, FileText, Flag, Globe, Layers3, Workflow,
  LayoutTemplate, MessageSquare, Palette, Presentation, ShieldCheck,
  ShoppingBag, SwatchBook, TriangleAlert, UserCheck,
} from 'lucide-react';

const visuals = {
  'business-automation': {
    title: 'An approval workflow',
    icon: Workflow,
    steps: [
      [ClipboardList, 'Request submitted'],
      [ShieldCheck, 'Sent to the right approver'],
      [BellRing, 'Decision recorded and shared'],
    ],
  },
  'ai-enablement': {
    title: 'A workplace AI assistant',
    icon: Bot,
    steps: [
      [MessageSquare, 'Employee asks a question'],
      [FileText, 'Answer links to an approved source'],
      [UserCheck, 'Uncertain answers go to a reviewer'],
    ],
  },
  'delivery-excellence': {
    title: 'A project delivery board',
    icon: Layers3,
    steps: [
      [Flag, 'Milestones and owners'],
      [TriangleAlert, 'Risks and dependencies'],
      [CalendarDays, 'Next decisions and due dates'],
    ],
  },
  'digital-launch': {
    title: 'Your online presence',
    icon: Globe,
    steps: [[LayoutTemplate, 'Business website'], [ShoppingBag, 'Online catalogue']],
  },
  'creative-studio': {
    title: 'Your brand in use',
    icon: Palette,
    steps: [[SwatchBook, 'Brand identity'], [Presentation, 'Presentations and brochures']],
  },
} as const;

export function ServiceVisual({id}: {id: keyof typeof visuals}) {
  const {title, icon: Icon, steps} = visuals[id];
  const List = id === 'business-automation' || id === 'ai-enablement' ? 'ol' : 'ul';

  return <figure className="service-visual" data-service={id}>
    <figcaption>
      <span className="service-visual-icon"><Icon size={40} strokeWidth={1.6} aria-hidden="true"/></span>
      <span>{title}</span>
    </figcaption>
    <List className="service-visual-steps">
      {steps.map(([StepIcon, label]) => <li key={label}>
        <StepIcon size={18} aria-hidden="true"/>
        <span>{label}</span>
      </li>)}
    </List>
  </figure>;
}
