import {
  Clock,
  Globe,
  Layers,
  LineChart,
  PieChart,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { AFMTopic } from '@/types';
import { cn } from '@/utils/cn';

const topicIconMap: Record<AFMTopic['iconName'], LucideIcon> = {
  LineChart,
  Globe,
  Layers,
  PieChart,
  TrendingUp,
  Clock,
};

interface TopicCardProps {
  topic: AFMTopic;
  className?: string;
}

export function TopicCard({ topic, className }: TopicCardProps) {
  const Icon = topicIconMap[topic.iconName];

  return (
    <article
      className={cn(
        'flex flex-col rounded-sm border border-border-200 bg-white p-6 transition-colors hover:border-gold-500/60',
        className,
      )}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm border border-gold-500/30 bg-ivory-50">
        <Icon aria-hidden="true" className="h-5 w-5 text-gold-600" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-navy-900">{topic.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{topic.description}</p>
    </article>
  );
}
