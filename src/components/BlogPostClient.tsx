"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  Calendar,
  Clock,
} from "lucide-react";
import { useLocalPhone } from "@/lib/useLocalPhone";
import { PhoneLink } from "@/components/PhoneLink";
import type { BlogPost } from "@/lib/blog-data";

interface BlogPostClientProps {
  post: BlogPost;
  categoryLabel: string;
  relatedPosts: BlogPost[];
}

export default function BlogPostClient({ post, categoryLabel, relatedPosts }: BlogPostClientProps) {
  const localPhone = useLocalPhone();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-sidebar text-sidebar-foreground overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container relative z-10 pt-24 pb-8 md:pt-32 md:pb-24 lg:pt-32">
          <Link href="/blog">
            <span className="inline-flex items-center gap-1 text-sidebar-foreground/60 hover:text-accent transition-colors text-xs md:text-sm font-display font-bold tracking-wider mb-4 md:mb-6 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
              BACK TO BLOG
            </span>
          </Link>
          <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
            <span className="px-2 py-0.5 md:px-3 md:py-1 bg-accent text-accent-foreground text-[11px] md:text-xs font-display font-bold tracking-wider">
              {categoryLabel}
            </span>
          </div>
          <h1 className="text-display text-2xl md:text-6xl mb-4 md:mb-6 max-w-4xl leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 md:gap-6 text-sidebar-foreground/60 text-xs md:text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
              {formatDate(post.publishedDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-card py-8 md:py-16">
        <div className="container">
          <article className="max-w-3xl mx-auto">
            <div
              className="prose prose-sm md:prose-lg max-w-none
                prose-headings:font-display prose-headings:tracking-wide prose-headings:text-foreground
                prose-h2:text-lg prose-h2:md:text-3xl prose-h2:mt-8 prose-h2:md:mt-12 prose-h2:mb-4 prose-h2:md:mb-6
                prose-h3:text-base prose-h3:md:text-2xl prose-h3:mt-6 prose-h3:md:mt-8 prose-h3:mb-3 prose-h3:md:mb-4
                prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:text-sm prose-p:md:text-base
                prose-li:text-muted-foreground prose-li:text-sm prose-li:md:text-base
                prose-strong:text-foreground
                prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                prose-ul:space-y-1 prose-ul:md:space-y-2 prose-ol:space-y-1 prose-ol:md:space-y-2"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {post.faqs && post.faqs.length > 0 && (
              <section className="mt-10 md:mt-14" aria-labelledby="post-faq">
                <h2 id="post-faq" className="font-display tracking-wide text-lg md:text-3xl text-foreground mb-4 md:mb-6">
                  Common questions
                </h2>
                <div className="divide-y divide-border border-y border-border">
                  {post.faqs.map((f) => (
                    <details key={f.q} className="group py-4">
                      <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-foreground text-sm md:text-base min-h-11">
                        <span>{f.q}</span>
                        <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                      </summary>
                      <p className="mt-2 text-muted-foreground text-sm md:text-base leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Tags */}
            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-border">
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 md:px-3 py-0.5 md:py-1 bg-accent/10 text-accent text-[11px] md:text-xs font-display font-bold tracking-wider uppercase border-2 border-accent/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-secondary py-8 md:py-16 border-t-2 md:border-t-4 border-border">
          <div className="container">
            <h2 className="text-display text-xl md:text-4xl mb-4 md:mb-8">
              RELATED ARTICLES
            </h2>
            <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 md:gap-8">
              {relatedPosts.map((related) => (
                <Link key={related.slug} href={`/blog/${related.slug}`}>
                  <article className="group bg-card border-2 md:border border-border hover:border-accent transition-all cursor-pointer flex flex-row md:flex-col">
                    <div className="w-24 flex-shrink-0 md:w-full md:aspect-[16/9] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={related.featuredImage}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3 md:p-6 flex flex-col min-w-0">
                      <h3 className="text-display text-sm md:text-lg mb-1 md:mb-2 group-hover:text-accent transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-muted-foreground text-xs md:text-sm line-clamp-2">
                        {related.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-accent text-accent-foreground py-12 md:py-24">
        <div className="container text-center">
          <h2 className="text-display text-2xl md:text-5xl mb-4 md:mb-6">
            NEED HELP WITH YOUR PROJECT?
          </h2>
          <p className="text-sm md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Get a free consultation from our team of licensed ironwork
            professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent text-sm md:text-lg px-6 md:px-8 py-4 md:py-6 w-full sm:w-auto"
              >
                GET FREE QUOTE
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </Link>
            <PhoneLink tel={localPhone.tel}>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent text-sm md:text-lg px-6 md:px-8 py-4 md:py-6 w-full sm:w-auto"
              >
                <Phone className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                {localPhone.display}
              </Button>
            </PhoneLink>
          </div>
        </div>
      </section>
    </div>
  );
}
