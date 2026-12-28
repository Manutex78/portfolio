import { lazy, useState, type ComponentType } from "react";
import { useI18n } from "../i18n/LanguageContext";

// Puts a page's code in its own file, downloaded the first time it's needed.
// preload() fetches it early: the page then opens at once, without a loading state in between.
export function lazyPage<P extends object>(load: () => Promise<ComponentType<P>>) {
  let loaded: ComponentType<P> | undefined;

  const preload = async (): Promise<ComponentType<P>> => {
    try {
      return (loaded = await load());
    } catch {
      // Offline, or a new version of the site replaced the file while this tab was open
      return LoadError;
    }
  };

  const Lazy = lazy(async () => ({ default: await preload() })) as unknown as ComponentType<P>;

  function Page(props: P) {
    // Chosen once: swapping components later would reset the page's state
    const [Component] = useState(() => loaded ?? Lazy);
    return <Component {...props} />;
  }
  Page.preload = preload;
  return Page;
}

function LoadError() {
  const { t } = useI18n();
  return (
    <section className="section">
      <h1 className="title">{t("load.error")}</h1>
      <button type="button" className="button" onClick={() => location.reload()}>
        {t("load.retry")}
      </button>
    </section>
  );
}
