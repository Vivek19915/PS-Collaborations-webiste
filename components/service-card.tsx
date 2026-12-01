import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServicePillar } from "@/lib/site-config";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function ServiceCard({ service }: { service: ServicePillar }) {
  const Icon = service.icon;

  return (
    <Card className="group h-full border border-border/70 ring-0 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5">
      <Image
        src={`/images/services/${service.slug}.jpg`}
        alt={service.name}
        width={400}
        height={225}
        className="aspect-video w-full object-cover"
      />
      <CardHeader>
        <span className="-mt-9 flex size-11 items-center justify-center rounded-xl bg-brand-navy text-brand-indigo ring-4 ring-card">
          <Icon className="size-5.5" />
        </span>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold text-brand-navy">
            {service.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
        </div>
        <Link
          href={`/services/${service.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo transition-colors group-hover:text-brand-indigo-hover"
        >
          Learn more
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
