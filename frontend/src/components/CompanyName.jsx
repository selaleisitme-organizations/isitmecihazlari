import { MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { COMPANY_NAME, COMPANY_SUFFIX } from "../seo/pages";

/**
 * The company name, always in Turkish because it is a registered name, and never broken over two lines. `legal` adds
 * the company type, in the same size and weight.
 * `withLocation` puts Sarıyer beside it as a light pill with a pin, so it reads as the place, not as part of the name.
 */
export default function CompanyName({ legal = false, withLocation = false, pillClassName = "border-blue-200 bg-white text-blue-700" }) {
  const { t } = useTranslation();
  return (
    <>
      <span lang="tr" dir="ltr">
        <span className="whitespace-nowrap">{COMPANY_NAME}</span>
        {legal && (
          <>
            {" "}
            <span className="whitespace-nowrap">{COMPANY_SUFFIX}</span>
          </>
        )}
      </span>
      {withLocation && (
        <>
          {" "}
          <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 py-1 align-middle text-base font-medium tracking-normal ${pillClassName}`}>
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {t("navigation.location")}
          </span>
        </>
      )}
    </>
  );
}
