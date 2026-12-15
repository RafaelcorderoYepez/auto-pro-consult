import { Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { SurveyHeader } from "@/components/survey-kit";

export function AppHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: ReactNode }) {
  return <SurveyHeader icon={<Wrench className="size-5" />} title={title} subtitle={subtitle} right={right} />;
}
