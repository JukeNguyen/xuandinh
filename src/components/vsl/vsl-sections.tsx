import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/layout/container";
import { Countdown } from "@/components/vsl/countdown";
import { CtaButton, ScrollOnButton } from "@/components/vsl/cta-button";
import { Placeholder } from "@/components/vsl/placeholder";
import { Reveal } from "@/components/vsl/reveal";
import { faqContent } from "@/content/faq";
import { methodContent } from "@/content/method";
import { siteConfig } from "@/content/site-config";
import { vslContent } from "@/content/vsl";
import { cn } from "@/lib/utils";

const GOLD_DIVIDER = "border-t-4 border-accent";

function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("font-display text-h1 text-center uppercase", className)}>{children}</h2>
  );
}

function CtaBanner({ location }: { location: string }) {
  return (
    <div className="py-12">
      <Container width="narrow">
        <CtaButton
          label={vslContent.ctaBanner.label}
          sub={vslContent.ctaBanner.sub}
          ctaLocation={location}
        />
      </Container>
    </div>
  );
}

/* 1. Hero + video ------------------------------------------------------- */
export function VslHero() {
  const { hero } = vslContent;
  return (
    <section className="bg-bg relative overflow-hidden pt-8 pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[480px] max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.25),transparent_70%)]"
      />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <p className="font-display text-body-lg tracking-eyebrow uppercase">{siteConfig.name}</p>
        <span className="border-accent text-foreground rounded-pill text-caption border px-4 py-1 font-semibold">
          {hero.badge}
        </span>
        <h1 className="font-display text-h1 max-w-5xl uppercase">
          {hero.headline.map((part) => (
            <span key={part.text} className={part.highlight ? "text-accent" : undefined}>
              {part.text}
            </span>
          ))}
        </h1>
        <p className="text-body-lg text-muted max-w-3xl">{hero.subheadline}</p>
        <p className="text-body text-foreground font-semibold">{hero.videoStep}</p>
        <div className="border-accent shadow-glow-accent bg-surface relative aspect-video w-full max-w-4xl overflow-hidden rounded-md border-2">
          {hero.videoEmbedUrl ? (
            <iframe
              src={hero.videoEmbedUrl}
              title={`Video giới thiệu ${siteConfig.name}`}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.35),transparent_70%)]">
              <span className="bg-accent/90 text-accent-foreground flex h-16 w-16 items-center justify-center rounded-full text-2xl">
                ▶
              </span>
              <Placeholder>{hero.videoPlaceholder}</Placeholder>
            </div>
          )}
        </div>
        <Countdown className="mt-2" />
        <CtaButton
          label={vslContent.ctaBanner.label}
          sub={vslContent.ctaBanner.sub}
          ctaLocation="vsl-hero"
          className="mt-2"
        />
      </Container>
    </section>
  );
}

/* 2. Bên trong có gì ---------------------------------------------------- */
function ModuleCard({
  label,
  title,
  description,
  bullets,
  reverse,
}: {
  label: string;
  title: string;
  description: string;
  bullets: readonly string[];
  reverse: boolean;
}) {
  return (
    <Reveal>
      <article className="border-accent bg-surface/80 rounded-lg border-2 p-6 md:p-10">
        <h3 className="font-display text-h2 text-center uppercase">
          <span className="text-foreground italic">{label}: </span>
          <span className="text-accent">{title}</span>
        </h3>
        <p className="text-body text-muted mx-auto mt-3 max-w-2xl text-center">{description}</p>
        <div
          className={cn(
            "mt-8 grid items-center gap-8 md:grid-cols-2",
            reverse && "md:[&>*:first-child]:order-2",
          )}
        >
          <ul className="space-y-3">
            {bullets.map((b) => (
              <li key={b} className="text-body text-foreground flex gap-3">
                <span className="text-accent mt-1 shrink-0">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="border-accent/60 flex aspect-[4/3] items-center justify-center rounded-md border border-dashed">
            <Placeholder>{vslContent.inside.imagePlaceholder}</Placeholder>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function VslInside() {
  const { inside } = vslContent;
  const modules = [
    ...methodContent.pillars.map((p, i) => ({
      label: `Trụ cột ${i + 1}`,
      title: p.name,
      description: p.mission,
      bullets: [p.transformation],
    })),
    ...inside.extraModules,
  ];

  return (
    <section
      className={cn(
        GOLD_DIVIDER,
        "py-section-sm bg-[linear-gradient(180deg,#12201a_0%,var(--color-bg)_60%)]",
      )}
    >
      <Container width="narrow" className="text-center">
        <p className="font-display text-h3 uppercase">{inside.eyebrow}</p>
        <SectionTitle className="text-accent text-hero mt-2">{inside.title}</SectionTitle>
        <p className="bg-accent/15 text-accent mx-auto mt-6 inline-block rounded-sm px-3 py-1 font-semibold">
          {inside.highlightLine}
        </p>
        <p className="text-body-lg mt-3 font-semibold">{inside.subline}</p>
      </Container>
      <Container className="mt-12 flex max-w-5xl flex-col gap-10">
        {modules.map((m, i) => (
          <ModuleCard key={m.title} {...m} reverse={i % 2 === 1} />
        ))}
      </Container>
    </section>
  );
}

/* 3. Dành cho bạn nếu ------------------------------------------------------ */
export function VslForYou() {
  const { forYou } = vslContent;
  return (
    <section className="bg-bg py-section-sm">
      <Container width="narrow">
        <Reveal>
          <h2 className="font-display text-h2 text-center">{forYou.title}</h2>
          <ul className="mx-auto mt-8 max-w-xl space-y-4">
            {forYou.items.map((item) => (
              <li key={item} className="text-body-lg flex gap-3 font-semibold">
                <span className="text-accent shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/* 4. Giá trị bên trong ------------------------------------------------------ */
export function VslValue() {
  const { value } = vslContent;
  return (
    <section className="bg-bg pb-section-sm">
      <Container width="narrow">
        <Reveal>
          <SectionTitle className="text-hero">{value.title}</SectionTitle>
          <ul className="mx-auto mt-10 max-w-2xl space-y-5">
            {value.items.map((item) => (
              <li key={item.name}>
                <p className="text-body-lg font-semibold">
                  <span className="text-accent underline underline-offset-4">
                    {item.value ? `Giá trị ${item.value}` : <Placeholder>giá trị</Placeholder>}
                  </span>{" "}
                  : {item.icon} {item.name}
                </p>
                <p className="text-body text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <p className="font-display text-h3 text-accent">
              {value.totalLabel} {value.totalValue ?? <Placeholder>tổng giá trị</Placeholder>}
            </p>
            <p className="font-display text-h3 mt-2">
              {value.priceLabel}{" "}
              {value.priceBefore ? (
                <s className="text-error">{value.priceBefore}</s>
              ) : (
                <Placeholder>giá gốc</Placeholder>
              )}{" "}
              {value.priceNow ? (
                <span className="text-accent">{value.priceNow}</span>
              ) : (
                <Placeholder>giá hiện tại</Placeholder>
              )}
            </p>
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <div className="border-accent bg-surface rounded-lg border-2 border-dashed p-6 md:p-10">
            <h3 className="font-display text-h2 text-accent text-center uppercase">
              {value.bonusTitle}
            </h3>
            <ul className="mx-auto mt-6 max-w-xl space-y-3">
              {value.bonuses.map((b) => (
                <li key={b} className="text-body-lg flex gap-3 font-semibold">
                  <span className="text-accent shrink-0">+</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* 5. Hai lựa chọn --------------------------------------------------------- */
export function VslChoices() {
  const { choices } = vslContent;
  return (
    <section
      className={cn(
        GOLD_DIVIDER,
        "py-section-sm bg-[linear-gradient(180deg,#12201a_0%,var(--color-bg)_70%)]",
      )}
    >
      <Container className="max-w-5xl">
        <SectionTitle className="text-hero">{choices.title}</SectionTitle>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="border-error/70 rounded-lg border-2 border-dashed p-6 md:p-8">
            <h3 className="font-display text-h2 text-center">{choices.stay.title}</h3>
            <ul className="text-muted mt-6 space-y-3">
              {choices.stay.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-error shrink-0">✕</span>
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ScrollOnButton
                label={choices.stay.buttonLabel}
                sub={choices.stay.buttonSub}
                targetId="offer"
              />
            </div>
          </Reveal>
          <Reveal
            delay={0.1}
            className="border-accent shadow-glow-accent rounded-lg border-2 p-6 md:p-8"
          >
            <h3 className="font-display text-h2 text-accent text-center">{choices.join.title}</h3>
            <ul className="mt-6 space-y-3">
              {choices.join.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent shrink-0">✓</span>
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaButton
                label={choices.join.buttonLabel}
                sub={choices.join.buttonSub}
                ctaLocation="vsl-choices"
              />
            </div>
          </Reveal>
        </div>
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <p className="text-body-lg font-semibold">{choices.afterTitle}</p>
          <ul className="mt-4 space-y-3 pl-6">
            {choices.after.map((a) => (
              <li key={a} className="text-body-lg list-disc">
                {a}
              </li>
            ))}
          </ul>
          <p className="text-body-lg mt-6 font-semibold">{choices.closing}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/* 6. Ưu đãi + đăng ký -------------------------------------------------------- */
export function VslOffer() {
  const { offer, value } = vslContent;
  const hasSpots = offer.spotsFilled !== null && offer.spotsTotal !== null;

  return (
    <section id="offer" className={cn(GOLD_DIVIDER, "bg-surface py-section-sm")}>
      <Container width="narrow" className="text-center">
        <SectionTitle className="text-hero">
          {offer.title} <span className="text-accent">{siteConfig.shortName}</span> ngay
        </SectionTitle>
        <p className="text-body-lg text-muted mx-auto mt-4 max-w-2xl">{offer.subtitle}</p>
      </Container>

      <Container className="mt-10 max-w-2xl">
        <Reveal>
          <div className="border-accent bg-bg rounded-lg border-2 p-6 text-center md:p-10">
            <p className="font-display text-h2 uppercase">{siteConfig.name}</p>
            {hasSpots ? (
              <p className="text-body mt-2 font-semibold">
                ⚠️ {offer.spotsFilled}/{offer.spotsTotal} suất đã có người đăng ký
              </p>
            ) : null}
            <p className="text-caption text-muted mt-1">{offer.spotsNote}</p>
            <div className="mt-6 space-y-1">
              <p className="font-display text-h3 text-error">
                Trước đây:{" "}
                {value.priceBefore ? (
                  <s>{value.priceBefore}</s>
                ) : (
                  <Placeholder>giá gốc</Placeholder>
                )}
              </p>
              <p className="font-display text-hero text-accent">
                {value.priceNow ?? <Placeholder>giá hiện tại</Placeholder>}
              </p>
            </div>
            <Countdown className="mt-6" />
            <div className="mt-8">
              <CtaButton label={offer.ctaLabel} sub={offer.ctaSub} ctaLocation="vsl-offer" />
            </div>
            <p className="text-caption text-muted mt-3">{offer.privacy}</p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="border-accent/70 bg-bg rounded-lg border-2 p-6 md:p-8">
            <h3 className="font-display text-h2 bg-accent text-accent-foreground rounded-sm px-3 py-1 text-center">
              {offer.everythingTitle}
            </h3>
            <ul className="mt-6 space-y-3">
              {offer.everything.map((e) => (
                <li key={e} className="text-body-lg flex gap-3 font-semibold">
                  <span className="shrink-0">✅</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <h3 className="font-display text-h2">{offer.guaranteeTitle}</h3>
          <p className="text-body text-muted mt-3">
            {offer.guaranteeText ?? (
              <Placeholder>điều khoản hoàn tiền thật (thời hạn, điều kiện)</Placeholder>
            )}
          </p>
          <p className="border-accent text-body mt-8 rounded-md border-2 border-dashed px-4 py-4 font-semibold">
            {offer.urgencyLine}
          </p>
        </Reveal>
      </Container>
      <CtaBanner location="vsl-offer-bottom" />
    </section>
  );
}

/* 7. Kết quả ------------------------------------------------------------- */
export function VslResults() {
  const { results } = vslContent;
  const cards =
    results.testimonials.length > 0
      ? results.testimonials
      : Array.from({ length: results.placeholderCount }, () => null);

  return (
    <section className={cn(GOLD_DIVIDER, "bg-bg py-section-sm")}>
      <Container>
        <SectionTitle className="text-hero">{results.title}</SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((t, i) => (
            <Reveal key={t?.name ?? i} delay={i * 0.1}>
              <article className="bg-surface border-border h-full rounded-lg border p-6">
                {t ? (
                  <>
                    <p className="font-display text-h3">{t.name}</p>
                    <p className="text-caption text-muted">{t.detail}</p>
                    <p className="text-body text-muted mt-4">“{t.quote}”</p>
                  </>
                ) : (
                  <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 text-center">
                    <Placeholder>Cảm nhận học viên #{i + 1}</Placeholder>
                    <p className="text-caption text-muted">
                      Tên thật · tuổi · nơi sống · kết quả cụ thể (ảnh/video càng tốt)
                    </p>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
      <CtaBanner location="vsl-results" />
    </section>
  );
}

/* 8. Câu chuyện người sáng lập ------------------------------------------- */
export function VslStory() {
  const { story } = vslContent;
  return (
    <section className="bg-bg">
      <div className="bg-[linear-gradient(180deg,var(--color-accent)_0%,var(--color-bg)_100%)] py-12 text-center">
        <Container>
          <p className="text-body font-semibold">{story.eyebrow}</p>
          <SectionTitle className="text-hero mt-2">{story.title}</SectionTitle>
          <p className="text-body-lg mx-auto mt-3 max-w-2xl font-semibold italic">
            {story.subtitle}
          </p>
        </Container>
      </div>
      <Container width="narrow" className="py-12">
        {story.paragraphs.length > 0 ? (
          <div className="text-body-lg space-y-5">
            {story.paragraphs.map((p) => (
              <Reveal key={p}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border-accent/60 rounded-lg border border-dashed p-6">
            <Placeholder>Câu chuyện thật của người sáng lập (ngôi thứ nhất, kèm ảnh)</Placeholder>
            <ol className="text-body text-muted mt-4 list-decimal space-y-2 pl-6">
              {story.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        )}
        <p className="font-display text-h3 mt-10 text-center">{story.closing}</p>
      </Container>
      <CtaBanner location="vsl-story" />
      <Countdown className="pb-12" />
    </section>
  );
}

/* 9. FAQ + CTA cuối --------------------------------------------------------- */
export function VslFaq() {
  const { finalCta, offer } = vslContent;
  return (
    <section className={cn(GOLD_DIVIDER, "bg-bg py-section-sm")}>
      <Container width="narrow">
        <SectionTitle className="text-hero">{faqContent.title}</SectionTitle>
        <Accordion className="mt-10">
          {faqContent.items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <span className="border-accent rounded-pill border-2 px-5 py-2 font-semibold">
            {finalCta.stillScrolling}
          </span>
          <CtaButton label={finalCta.label} sub={finalCta.sub} ctaLocation="vsl-final" />
          <Countdown />
          <p className="text-caption text-muted italic">
            {offer.guaranteeText ?? <Placeholder>dòng nhắc cam kết hoàn tiền</Placeholder>}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function VslFooter() {
  return (
    <footer className="border-border bg-bg border-t py-10 text-center">
      <p className="font-display text-body-lg uppercase">{siteConfig.name}</p>
      <p className="text-caption text-muted mt-2">{siteConfig.tagline}</p>
      <p className="text-caption text-muted-2 mt-4">
        © {new Date().getFullYear()} {siteConfig.name}. Bảo lưu mọi quyền.
      </p>
    </footer>
  );
}
