import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/MarkdownBody";
import { prisma } from "@/lib/prisma";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resource = await prisma.resource.findUnique({ where: { slug: params.slug } });
  if (!resource) return { title: "Not found" };
  return { title: resource.title };
}

export default async function ResourceDetailPage({ params }: Props) {
  const resource = await prisma.resource.findUnique({ where: { slug: params.slug } });
  if (!resource) notFound();

  return (
    <article className="space-y-6">
      <Link href="/resources" className="text-sm font-semibold text-accent hover:underline">
        ← Back to library
      </Link>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{resource.category}</p>
        <h1 className="text-4xl font-semibold text-ink">{resource.title}</h1>
        <p className="text-lg text-ink-muted">{resource.excerpt}</p>
      </div>
      <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-sm">
        <MarkdownBody content={resource.body} />
      </div>
    </article>
  );
}
