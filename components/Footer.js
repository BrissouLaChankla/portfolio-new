import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { GEO_PAGE_ORDER, getRegistryForGeoKey } from "@/data/geoDeveloperPageRegistry";
import { BEATRICE_API, TOKENS } from "@/utils/beatrice";

export default async function Footer() {
  const locale = await getLocale();
  const token = TOKENS[locale] || TOKENS.fr; // fallback sur français

  const articles = await fetch(
    `${BEATRICE_API}/articles?token=${token}&limit=3&onlyPublished=true`
  );
  const { data } = await articles.json();

  const t = await getTranslations("Footer");

  const geoLinks = GEO_PAGE_ORDER.map((geoKey) => {
    const reg = getRegistryForGeoKey(geoKey);
    if (!reg) return null;
    const slug = locale === "en" ? reg.enSlug : reg.frSlug;
    const label =
      locale === "en"
        ? reg.enSlug.replaceAll("-", " ")
        : reg.frSlug.replaceAll("-", " ");
    return { key: geoKey, href: `/${locale}/${slug}/`, label };
  }).filter(Boolean);

  return (
    <div className="bg-base-200 text-base-content p-10 w-full ">
      <footer className="footer m-auto max-w-screen-xl">
        <aside>
          <a href="#">
            <img
              src="/logo.svg"
              className="w-12 h-12"
              width={160}
              height={160}
              quality={100}
              alt="Logo Brice Eliasse"
            />
          </a>
          <p>
            <span className="text-xl font-semibold tracking-normal">
              Brice Eliasse
            </span>
            <br />
            Copyright © {new Date().getUTCFullYear()}{" "}
            <span className="hidden sm:inline">- {t("allRightsReserved")}</span>
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">{t("latestPosts")}</h6>
          {data.map((article, i) => (
            <Link
              key={i}
              href={`/${locale}/articles/${article.slug}`}
              className="link link-hover line-clamp-1 max-w-xl"
            >
              {article.title}
            </Link>
          ))}
        </nav>
        <nav>
          <h6 className="footer-title">SEO local</h6>
          {geoLinks.map((l) => (
            <Link key={l.key} href={l.href} className="link link-hover">
              {l.label}
            </Link>
          ))}
        </nav>
        <nav>
          <h6 className="footer-title">{t("contact")}</h6>
          <span>{t("address")}</span>
          <span>
            SIRET :{" "}
            <a
              href="https://www.societe.com/societe/monsieur-brice-eliasse-923386692.html"
              target="_blank"
              rel="noopener noreferrer"
              className="link link-hover "
            >
              {" "}
              923 386 692 00019
            </a>
          </span>
        </nav>
      </footer>
    </div>
  );
}
