import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "./locales";

export default getRequestConfig(async ({ requestLocale }) => {
  // Validate that the incoming `locale` parameter is valid
  let locale = await requestLocale;

  if (!locale || !locales.includes(locale as typeof locales[number])) {
    locale = "fr";
  }

  try {
    const messages = (await import(`../../../messages/${locale}.json`)).default;

    return {
      locale,
      messages,
      timeZone: "Africa/Casablanca",
      now: new Date(),
    };
  } catch {
    notFound();
  }
});
