// import { ShieldCheck, Sparkles, Sprout } from "lucide-react";

// import { PageHero } from "@/components/common/PageHero";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/common/Reveal";
import { Seo } from "@/components/common/Seo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainLayout } from "@/components/layout/MainLayout";
import brandCarousel4 from "@/assets/image/轮播/341AA3B6-2811-4A06-A794-16BEDF82475C.png";
import brandCarousel5 from "@/assets/image/轮播/FE6A631A-3D3F-4414-B30E-57E74E2B8DFD.png";
import brandCarousel3 from "@/assets/image/轮播/316AAAD2-793B-4194-A0CB-33D43F913C8F.png";
import brandCarousel1 from "@/assets/image/轮播/1F74D11A-50D7-4E05-A251-0E542C79336A.png";
import brandCarousel2 from "@/assets/image/轮播/E9D2322A-9691-4145-B2A6-43E04369A8DE.png";
import {
  brandHighlights, 
  // brandValues, 
  // standards
} from "@/data/site";

// const icons = [Sparkles, ShieldCheck, Sprout];

const brandCarouselImages = [
  brandCarousel1,
  brandCarousel2,
  brandCarousel3,
  brandCarousel4,
  brandCarousel5,
] as const;
const BRAND_CAROUSEL_INTERVAL = 4000;

export function BrandPage() {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [isBannerHovered, setIsBannerHovered] = useState(false);

  useEffect(() => {
    if (brandCarouselImages.length <= 1 || isBannerHovered) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % brandCarouselImages.length);
    }, BRAND_CAROUSEL_INTERVAL);

    return () => {
      window.clearInterval(timer);
    };
  }, [isBannerHovered]);

  return (
    <MainLayout>
      <Seo title="品牌中心" />
      {/* <PageHero
        eyebrow="Brand Center"
        title="甄选好仙草，健康更放心"
        description="循四时之序，应天地之气，这是中式养生延续千年的从容智慧。我们走遍山川田野，寻一味道地仙草，承袭东方食养的千年智慧。以现代科技激发草本的内蕴，以严苛标准传递每一口安心的承诺。让中药文化不再是典籍里的遥远回声，而是日常里触手可及的温暖陪伴。"
      /> */}

      {/* <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-3">
          {brandValues.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;

            return (
              <Reveal
                key={item.id}
                delay={0.08 * index}
                className="rounded-[32px] border border-brand-gold/10 bg-white p-8 shadow-[0_18px_44px_rgba(18,34,25,0.05)]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/12 text-brand-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-serif-display text-3xl text-brand-ink">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-muted">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </section> */}

      {/* <section className="section-space bg-brand-sand/45">
        <div className="container grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <SectionHeading
            eyebrow="Selection System"
            title="四重甄选准则，一以贯之的承诺"
            description="道地可溯 · 科学可证 · 工艺可考 · 体验可感"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {standards.map((item, index) => (
              <Reveal
                key={item.id}
                delay={0.06 * index}
                className="rounded-[30px] border border-brand-gold/10 bg-white p-7 shadow-[0_12px_32px_rgba(18,34,25,0.05)]"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-brand-gold/75">标准 {index + 1}</p>
                <h3 className="mt-4 font-serif-display text-2xl text-brand-ink">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-muted">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section-space">
        <div className="container">
          <SectionHeading
            eyebrow="Brand Highlights"
            title="仙草集团战略规划布局"
            description="从产品研发、生产制造、市场销售全链路，实现全流程闭环管控"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
            <Reveal className="grid gap-5">
              {brandHighlights.map((item) => (
                <div key={item.label} className="rounded-[30px] border border-brand-gold/10 bg-brand-forest p-8 text-brand-paper shadow-[0_20px_48px_rgba(18,34,25,0.14)]">
                  <p className="font-serif-display text-2xl text-brand-gold">{item.value}</p>
                  <p className="mt-4 text-sm tracking-[0.05em] text-brand-paper/72">{item.label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="overflow-hidden rounded-[36px] border border-brand-gold/10 bg-white p-4 shadow-[0_16px_40px_rgba(18,34,25,0.06)]">
              <div
                className="relative h-[420px] overflow-hidden rounded-[28px]"
                onMouseEnter={() => setIsBannerHovered(true)}
                onMouseLeave={() => setIsBannerHovered(false)}
              >
                {brandCarouselImages.map((banner, index) => (
                  <img
                    key={banner}
                    src={banner}
                    alt={`仙草甄选品牌轮播图 ${index + 1}`}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${index === currentBannerIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
                  />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {brandCarouselImages.map((banner, index) => (
                  <button
                    key={banner}
                    type="button"
                    aria-label={`切换到第 ${index + 1} 张`}
                    onClick={() => setCurrentBannerIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${index === currentBannerIndex ? "w-8 bg-brand-gold" : "w-2.5 bg-brand-sand hover:bg-brand-gold/40"}`}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* <section className="section-space bg-brand-sand/45">
        <div className="container">
          <SectionHeading
            eyebrow="Timeline"
            title="用清晰的里程碑建立品牌成长叙事"
            description="时间轴保留复刻站中品牌历程的表达方式，但以更现代的模块结构强化阅读节奏。"
          />
          <div className="mt-12 space-y-6">
            {timeline.map((item, index) => (
              <Reveal
                key={item.year}
                delay={0.06 * index}
                className="grid gap-5 rounded-[32px] border border-brand-gold/10 bg-white p-8 shadow-[0_12px_32px_rgba(18,34,25,0.05)] md:grid-cols-[160px_1fr]"
              >
                <div className="font-serif-display text-4xl text-brand-gold">{item.year}</div>
                <div>
                  <h3 className="font-serif-display text-2xl text-brand-ink">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-brand-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}
    </MainLayout>
  );
}
