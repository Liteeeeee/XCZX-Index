import { ArrowRight, Leaf, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import bannerHeadquarters from "@/assets/image/indexBanner/仙草甄选总部北京市三元桥天元港中心.png";
import bannerPromotion from "@/assets/image/indexBanner/仙草甄选线下推广会现场.png";
import bannerLiveBase from "@/assets/image/indexBanner/仙草甄选天津直播基地.png";
import { Reveal } from "@/components/common/Reveal";
import { Seo } from "@/components/common/Seo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MainLayout } from "@/components/layout/MainLayout";
import { HOTLINE_TEL } from "@/config/contact";
import { ENABLE_JOIN } from "@/config/features";
import {
  homeHero,
  homeStats,
  standards,
} from "@/data/site";
import {
  fallbackHomeNews,
  fallbackHomeProducts,
  fetchFeaturedWebsiteArticles,
  fetchFeaturedWebsiteProducts,
  getNewsHref,
} from "@/data/websiteApi";

const shouldHydrateFromApi = import.meta.env.MODE !== "test";
const heroBanners = [
  {
    src: bannerHeadquarters,
    label: "仙草甄选总部北京市三元桥天元港中心",
  },
  {
    src: bannerPromotion,
    label: "仙草甄选线下推广会现场",
  },
  {
    src: bannerLiveBase,
    label: "仙草甄选天津直播基地",
  },
] as const;
const HERO_BANNER_INTERVAL = 4000;

export function HomePage() {
  const [featuredNews, setFeaturedNews] = useState(fallbackHomeNews);
  const [featuredProducts, setFeaturedProducts] = useState(fallbackHomeProducts);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [isBannerHovered, setIsBannerHovered] = useState(false);

  useEffect(() => {
    if (!shouldHydrateFromApi) {
      return;
    }

    let disposed = false;

    void Promise.all([
      fetchFeaturedWebsiteArticles(),
      fetchFeaturedWebsiteProducts(),
    ]).then(([news, products]) => {
      if (disposed) {
        return;
      }

      if (news.length > 0) {
        setFeaturedNews(news);
      }

      if (products.length > 0) {
        setFeaturedProducts(products);
      }
    });

    return () => {
      disposed = true;
    };
  }, []);

  useEffect(() => {
    if (heroBanners.length <= 1 || isBannerHovered) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % heroBanners.length);
    }, HERO_BANNER_INTERVAL);

    return () => {
      window.clearInterval(timer);
    };
  }, [isBannerHovered]);

  return (
    <MainLayout>
      <Seo title="首页" />
      <section className="relative overflow-hidden bg-brand-forest pb-20 pt-16 text-brand-paper sm:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,160,100,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(110,145,104,0.24),transparent_28%)]" />
        <div className="container relative grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <Reveal className="space-y-8">
            <div className="inline-flex rounded-full border border-brand-gold/20 bg-brand-paper/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-brand-gold/80">
              {homeHero.eyebrow}
            </div>
            <div className="space-y-6">
              <h1 className="font-serif-display text-5xl leading-tight sm:text-6xl xl:text-7xl">
                {homeHero.title}
              </h1>
              <p className="max-w-xl text-base leading-8 text-brand-paper/72 sm:text-lg">{homeHero.description}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/brand"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-7 py-4 text-sm font-medium text-brand-forest transition hover:-translate-y-1"
              >
                {homeHero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {ENABLE_JOIN ? (
                <Link
                  to="/join#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold/20 bg-brand-paper/5 px-7 py-4 text-sm text-brand-paper transition hover:border-brand-gold/40 hover:bg-brand-paper/10"
                >
                  {homeHero.secondaryCta}
                </Link>
              ) : (
                <a
                  href={`tel:${HOTLINE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold/20 bg-brand-paper/5 px-7 py-4 text-sm text-brand-paper transition hover:border-brand-gold/40 hover:bg-brand-paper/10"
                >
                  {homeHero.secondaryCta}
                </a>
              )}
            </div>
            <div className="hidden gap-4 pt-6 sm:grid-cols-2 lg:grid xl:gap-6 xl:pt-8 2xl:grid-cols-4">
              {homeStats.map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={0.08 * index}
                  className="flex min-h-[152px] flex-col rounded-[28px] border border-brand-gold/10 bg-brand-paper/5 p-5 backdrop-blur lg:min-h-[176px] lg:rounded-[32px] lg:p-6 xl:min-h-[188px] xl:p-7"
                >
                  <p className="font-serif-display text-3xl leading-none text-brand-gold lg:text-4xl xl:text-[2.75rem]">{item.value}</p>
                  <p className="mt-4 max-w-[8ch] text-sm leading-7 text-brand-paper/72 lg:text-base lg:leading-8">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal className="hidden lg:block relative">
            <div className="absolute -left-8 top-10 hidden h-24 w-24 rounded-full border border-brand-gold/20 lg:block" />
            <div className="absolute -right-4 bottom-10 hidden h-28 w-28 rounded-full bg-brand-gold/15 blur-3xl lg:block" />
            <div
              className="overflow-hidden rounded-[36px] border border-brand-gold/15 bg-brand-paper/5 p-4 shadow-[0_30px_90px_rgba(11,22,14,0.35)] backdrop-blur"
              onMouseEnter={() => setIsBannerHovered(true)}
              onMouseLeave={() => setIsBannerHovered(false)}
            >
              <div className="relative h-[520px] overflow-hidden rounded-[28px] bg-brand-forest/20">
                {heroBanners.map((banner, index) => (
                  <img
                    key={banner.label}
                    src={banner.src}
                    alt={banner.label}
                    className={`absolute inset-0 h-[520px] w-full object-cover transition-all duration-700 ${index === currentBannerIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
                  />
                ))}
                <div className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-forest/85 via-brand-forest/35 to-transparent px-6 py-5 transition-opacity duration-300 ${isBannerHovered ? "opacity-100" : "opacity-0"}`}>
                  <p className="text-sm tracking-[0.2em] text-brand-gold/85"></p>
                  <p className="mt-2 text-xl font-medium text-brand-paper">{heroBanners[currentBannerIndex].label}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {heroBanners.map((banner, index) => (
                  <button
                    key={banner.label}
                    type="button"
                    aria-label={`切换到${banner.label}`}
                    onClick={() => setCurrentBannerIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${index === currentBannerIndex ? "w-8 bg-brand-gold" : "w-2.5 bg-brand-paper/35 hover:bg-brand-paper/55"}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="hidden lg:block section-space">
        <div className="container grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeading
            eyebrow="Brand Story"
            title="甄选好仙草，健康更放心"
            description="承袭东方食养的千年智慧，以科技焕发草本底蕴，用品质构筑值得托付的健康平台。"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {standards.map((item, index) => (
              <Reveal
                key={item.id}
                delay={0.06 * index}
                className="rounded-[32px] border border-brand-gold/10 bg-white p-7 shadow-[0_12px_30px_rgba(18,34,25,0.05)]"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/12 text-brand-gold">
                  <Leaf className="h-5 w-5" />
                </div>
                <h3 className="font-serif-display text-2xl text-brand-ink">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-muted">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {ENABLE_JOIN ? (
        <section className="hidden lg:block section-space bg-brand-sand/45">
          <div className="container">
            <SectionHeading
              eyebrow="Join Opportunity"
              title="以高端东方草本表达，重构更有成交力的合作场景"
              description="官网延续复刻站的招商结构，但在仙草甄选的品牌语境中，以轻奢、克制、自然的方式呈现合作价值。"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
              <Reveal className="overflow-hidden rounded-[36px] border border-brand-gold/10 bg-brand-forest p-4 text-brand-paper shadow-[0_20px_60px_rgba(18,34,25,0.18)]">
                <img
                  src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20Chinese%20herbal%20retail%20space%2C%20emerald%20green%20walls%2C%20warm%20gold%20shelves%2C%20premium%20gift%20box%20display%2C%20elegant%20interior%20photography%2C%20realistic&image_size=landscape_4_3"
                  alt="仙草甄选合作空间"
                  className="h-full min-h-[320px] w-full rounded-[28px] object-cover"
                />
              </Reveal>
              <Reveal className="grid gap-5">
                {[
                  "以东方草本轻奢美学提升终端陈列辨识度",
                  "围绕节令礼赠与企业福利形成高客单场景",
                  "官网、内容和渠道视觉形成统一品牌资产",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[30px] border border-brand-gold/10 bg-white p-7 shadow-[0_12px_32px_rgba(18,34,25,0.04)]"
                  >
                    <div className="flex items-center gap-3 text-brand-gold">
                      <Sparkles className="h-5 w-5" />
                      <span className="text-sm uppercase tracking-[0.25em] text-brand-gold/70">价值亮点</span>
                    </div>
                    <p className="mt-4 text-lg leading-8 text-brand-ink">{item}</p>
                  </div>
                ))}
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest transition hover:gap-3"
                >
                  查看招商方案
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-space">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Products"
            title="自研·甄选 四大品类"
            description="让中式养生的智慧，化作触手可及的日常陪伴。"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <Reveal
                key={product.id}
                delay={0.05 * index}
                className="group overflow-hidden rounded-[32px] border border-brand-gold/10 bg-white p-4 shadow-[0_16px_40px_rgba(18,34,25,0.06)]"
              >
                <img src={product.image} alt={product.name} className="h-72 w-full rounded-[24px] object-cover transition duration-500 group-hover:scale-[1.03]" />
                <div className="px-2 pb-2 pt-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-brand-gold/75">{product.subtitle}</p>
                  <h3 className="mt-3 font-serif-display text-2xl text-brand-ink">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-muted">{product.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-brand-sand px-3 py-1 text-xs text-brand-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-brand-gold/15 px-6 py-3 text-sm text-brand-ink transition hover:border-brand-gold/40 hover:bg-brand-gold/10"
            >
              查看全部产品
              <ArrowRight className="h-4 w-4 text-brand-gold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-sand/45">
        <div className="container">
          <SectionHeading
            eyebrow="Featured News"
            title="仙草甄选·新闻资讯"
            description="品质铸就信任，时光见证成长，不负每一份信任。"
          />
          {featuredNews[0] ? (
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="overflow-hidden rounded-[32px] border border-brand-gold/10 bg-white p-4 shadow-[0_16px_40px_rgba(18,34,25,0.06)]">
                <img src={featuredNews[0].cover} alt={featuredNews[0].title} className="block h-auto w-full rounded-[26px]" />
                <div className="px-2 pb-2 pt-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-brand-gold/75">{featuredNews[0].date}</p>
                  <h3 className="mt-4 font-serif-display text-3xl leading-snug text-brand-ink">{featuredNews[0].title}</h3>
                  <p className="mt-4 text-sm leading-7 text-brand-muted">{featuredNews[0].summary}</p>
                  <Link to={getNewsHref(featuredNews[0])} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-forest">
                    阅读详情
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <div className="grid gap-5">
                {featuredNews.slice(1).map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={0.08 * index}
                    className="grid gap-4 rounded-[30px] border border-brand-gold/10 bg-white p-4 shadow-[0_14px_36px_rgba(18,34,25,0.05)] sm:grid-cols-[180px_1fr]"
                  >
                    <div className="overflow-hidden rounded-[22px] sm:h-full sm:min-h-[180px]">
                      <img
                        src={item.cover}
                        alt={item.title}
                        className="block aspect-[16/10] w-full object-cover sm:h-full sm:aspect-auto"
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-brand-gold/75">{item.date}</p>
                        <h3 className="mt-3 text-xl font-medium leading-8 text-brand-ink">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-brand-muted">{item.summary}</p>
                      </div>
                      <Link to={getNewsHref(item)} className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest">
                        继续阅读
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </MainLayout>
  );
}
