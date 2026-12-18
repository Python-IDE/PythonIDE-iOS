(() => {
  "use strict";

  const text = {
    en: { title: "Release Notes", language: "Language", version: "Version", all: "All versions",
      loading: "Loading release notes…", failed: "Couldn’t load release notes.", retry: "Try Again" },
    vi: { title: "Có gì mới", language: "Ngôn ngữ", version: "Phiên bản", all: "Tất cả phiên bản",
      loading: "Đang tải ghi chú phát hành…", failed: "Không tải được ghi chú phát hành.", retry: "Thử lại" },
    id: { title: "Catatan Rilis", language: "Bahasa", version: "Versi", all: "Semua versi",
      loading: "Memuat catatan rilis…", failed: "Catatan rilis tidak dapat dimuat.", retry: "Coba Lagi" },
    it: { title: "Note di rilascio", language: "Lingua", version: "Versione", all: "Tutte le versioni",
      loading: "Caricamento delle note di rilascio…", failed: "Impossibile caricare le note di rilascio.", retry: "Riprova" },
    th: { title: "มีอะไรใหม่", language: "ภาษา", version: "เวอร์ชัน", all: "ทุกเวอร์ชัน",
      loading: "กำลังโหลดข้อมูลเวอร์ชัน…", failed: "โหลดข้อมูลเวอร์ชันไม่ได้", retry: "ลองอีกครั้ง" },
    pl: { title: "Informacje o wersji", language: "Język", version: "Wersja", all: "Wszystkie wersje",
      loading: "Wczytywanie informacji o wersji…", failed: "Nie udało się wczytać informacji o wersji.", retry: "Spróbuj ponownie" },
    tr: { title: "Sürüm Notları", language: "Dil", version: "Sürüm", all: "Tüm sürümler",
      loading: "Sürüm notları yükleniyor…", failed: "Sürüm notları yüklenemedi.", retry: "Yeniden dene" },
    uk: { title: "Що нового", language: "Мова", version: "Версія", all: "Усі версії",
      loading: "Завантаження опису змін…", failed: "Не вдалося завантажити опис змін.", retry: "Спробувати ще раз" },
    nl: { title: "Versiegeschiedenis", language: "Taal", version: "Versie", all: "Alle versies",
      loading: "Versiegeschiedenis laden…", failed: "De versiegeschiedenis kan niet worden geladen.", retry: "Probeer opnieuw" },
    sv: { title: "Versionshistorik", language: "Språk", version: "Version", all: "Alla versioner",
      loading: "Läser in versionshistorik…", failed: "Det gick inte att läsa in versionshistoriken.", retry: "Försök igen" },
    ms: { title: "Nota keluaran", language: "Bahasa", version: "Versi", all: "Semua versi",
      loading: "Memuatkan nota keluaran…", failed: "Nota keluaran tidak dapat dimuatkan.", retry: "Cuba lagi" },
    hi: { title: "रिलीज़ नोट्स", language: "भाषा", version: "वर्शन", all: "सभी वर्शन",
      loading: "रिलीज़ नोट्स लोड हो रहे हैं…", failed: "रिलीज़ नोट्स लोड नहीं हुए।", retry: "फिर कोशिश करें" },
    kk: { title: "Нұсқадағы өзгерістер", language: "Тіл", version: "Нұсқа", all: "Барлық нұсқалар",
      loading: "Өзгерістер жүктелуде…", failed: "Өзгерістерді жүктеу мүмкін болмады.", retry: "Қайталау" },
    fil: { title: "Mga pagbabago", language: "Wika", version: "Bersiyon", all: "Lahat ng bersiyon",
      loading: "Nilo-load ang mga pagbabago…", failed: "Hindi ma-load ang mga pagbabago.", retry: "Subukan ulit" },
    az: { title: "Buraxılış qeydləri", language: "Dil", version: "Versiya", all: "Bütün versiyalar",
      loading: "Buraxılış qeydləri yüklənir…", failed: "Buraxılış qeydləri yüklənmədi.", retry: "Yenidən cəhd et" },
    uz: { title: "Versiya yangiliklari", language: "Til", version: "Versiya", all: "Barcha versiyalar",
      loading: "Yangiliklar yuklanmoqda…", failed: "Yangiliklarni yuklab boʻlmadi.", retry: "Qayta urinish" },
    ky: { title: "Версиялар тарыхы", language: "Тил", version: "Версия", all: "Бардык версиялар",
      loading: "Жүктөлүүдө…", failed: "Чыгарылыштардагы жаңылыктарды жүктөө мүмкүн болгон жок.", retry: "Кайра аракет кылуу" },
    cs: { title: "Poznámky k vydání", language: "Jazyk", version: "Verze", all: "Všechny verze",
      loading: "Načítání…", failed: "Poznámky k vydání se nepodařilo načíst.", retry: "Zkusit znovu" },
    ro: { title: "Note de versiune", language: "Limbă", version: "Versiune", all: "Toate versiunile",
      loading: "Se încarcă…", failed: "Notele de versiune nu au putut fi încărcate.", retry: "Încearcă din nou" },
    sk: { title: "Poznámky k vydaniu", language: "Jazyk", version: "Verzia", all: "Všetky verzie",
      loading: "Načítava sa…", failed: "Poznámky k vydaniu sa nepodarilo načítať.", retry: "Skúsiť znova" },
    km: { title: "កំណត់ត្រាចេញផ្សាយ", language: "ភាសា", version: "កំណែ", all: "កំណែទាំងអស់",
      loading: "កំពុងផ្ទុក…", failed: "មិនអាចផ្ទុកកំណត់ត្រាចេញផ្សាយបានទេ។", retry: "សាកល្បងម្ដងទៀត" },
    hy: { title: "Թողարկման նշումներ", language: "Լեզու", version: "Տարբերակ", all: "Բոլոր տարբերակները",
      loading: "Բեռնվում է…", failed: "Չհաջողվեց բեռնել թողարկման նշումները։", retry: "Կրկին փորձել" },
    el: { title: "Σημειώσεις έκδοσης", language: "Γλώσσα", version: "Έκδοση", all: "Όλες οι εκδόσεις",
      loading: "Φόρτωση…", failed: "Δεν ήταν δυνατή η φόρτωση των σημειώσεων έκδοσης.", retry: "Νέα προσπάθεια" },
    hu: { title: "Kiadási megjegyzések", language: "Nyelv", version: "Verzió", all: "Összes verzió",
      loading: "Betöltés…", failed: "Nem sikerült betölteni a kiadási megjegyzéseket.", retry: "Újrapróbálkozás" },
    fi: { title: "Julkaisutiedot", language: "Kieli", version: "Versio", all: "Kaikki versiot",
      loading: "Ladataan…", failed: "Julkaisutietojen lataaminen epäonnistui.", retry: "Yritä uudelleen" },
    ar: { title: "سجل الإصدارات", language: "اللغة", version: "الإصدار", all: "كل الإصدارات",
      loading: "جارٍ التحميل…", failed: "تعذّر تحميل ملاحظات الإصدار.", retry: "إعادة المحاولة" },
    da: { title: "Versionsnoter", language: "Sprog", version: "Version", all: "Alle versioner",
      loading: "Indlæser…", failed: "Versionsnoterne kunne ikke indlæses.", retry: "Prøv igen" },
    es: { title: "Notas de la versión", language: "Idioma", version: "Versión", all: "Todas las versiones",
      loading: "Cargando las notas…", failed: "No se pudieron cargar las notas.", retry: "Reintentar" },
    "pt-BR": { title: "Notas da versão", language: "Idioma", version: "Versão", all: "Todas as versões",
      loading: "Carregando as notas…", failed: "Não foi possível carregar as notas.", retry: "Tentar novamente" },
    de: { title: "Versionsverlauf", language: "Sprache", version: "Version", all: "Alle Versionen",
      loading: "Versionsverlauf wird geladen…", failed: "Der Versionsverlauf konnte nicht geladen werden.", retry: "Erneut versuchen" },
    fr: { title: "Notes de version", language: "Langue", version: "Version", all: "Toutes les versions",
      loading: "Chargement des notes de version…", failed: "Impossible de charger les notes de version.", retry: "Réessayer" },
    "zh-Hans": { title: "更新日志", language: "语言", version: "版本", all: "所有版本",
      loading: "正在加载更新日志…", failed: "加载更新日志失败。", retry: "重试" },
    "zh-Hant": { title: "版本記錄", language: "語言", version: "版本", all: "所有版本",
      loading: "正在載入版本記錄…", failed: "無法載入版本記錄。", retry: "重試" },
    ja: { title: "アップデート履歴", language: "言語", version: "バージョン", all: "すべてのバージョン",
      loading: "アップデート履歴を読み込んでいます…", failed: "アップデート履歴を読み込めませんでした。", retry: "再試行" },
    ko: { title: "업데이트 내역", language: "언어", version: "버전", all: "모든 버전",
      loading: "업데이트 내역을 불러오는 중…", failed: "업데이트 내역을 불러오지 못했습니다.", retry: "다시 시도" },
    ru: { title: "История версий", language: "Язык", version: "Версия", all: "Все версии",
      loading: "Загрузка истории версий…", failed: "Не удалось загрузить историю версий.", retry: "Повторить" },
  };
  const byID = id => document.getElementById(id);
  const languageSelect = byID("changelog-language");
  const versionSelect = byID("changelog-version");
  const releaseList = byID("changelog-releases");
  const status = byID("changelog-status");
  const retry = byID("changelog-retry");
  const localeIDs = Object.keys(text);
  const versionPattern = /^v\d+\.\d+\.\d+$/;
  const query = new URLSearchParams(location.search);
  let releases;
  let failed = false;
  let language = [query.get("lang"), ...navigator.languages].map(matchLocale).find(Boolean) ?? "en";

  function matchLocale(tag) {
    const parts = (tag ?? "").toLowerCase().replaceAll("_", "-").split("-");
    const exact = localeIDs.find(id => id.toLowerCase() === parts.join("-"));
    if (exact) return exact;
    if (parts[0] === "zh") {
      if (parts.includes("hant")) return "zh-Hant";
      if (parts.includes("hans")) return "zh-Hans";
      return ["tw", "hk", "mo"].some(region => parts.includes(region)) ? "zh-Hant" : "zh-Hans";
    }
    return parts[0] === "pt" ? "pt-BR" : localeIDs.find(id => id === parts[0]);
  }

  function versionTarget() {
    const anchor = location.hash.slice(1);
    return versionPattern.test(anchor) ? byID(anchor) : null;
  }

  function syncSelectedVersion(scroll = false) {
    const target = versionTarget();
    releaseList.querySelector('[aria-current="location"]')?.removeAttribute("aria-current");
    target?.setAttribute("aria-current", "location");
    versionSelect.value = target?.id ?? "";
    if (scroll && target) {
      if (target === releaseList.firstElementChild) window.scrollTo(0, 0);
      else target.scrollIntoView({ block: "start" });
    }
  }

  function libraryUpdatesSection(updates) {
    const section = document.createElement("details");
    section.className = "changelog-libraries";
    const summary = document.createElement("summary");
    const summaryLocale = updates.localizations[language] ? language : "en";
    summary.textContent = updates.localizations[summaryLocale];
    summary.lang = summaryLocale;
    section.append(summary);

    const list = document.createElement("ul");
    for (const update of updates.rows) {
      const item = document.createElement("li");
      item.textContent = `${update.name} ${update.version}`;
      list.append(item);
    }
    section.append(list);
    return section;
  }

  function releaseArticle(release) {
    const article = document.createElement("article");
    article.className = "changelog-release";
    article.id = "v" + release.version;
    const heading = document.createElement("h2");
    const permalink = document.createElement("a");
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    url.hash = article.id;
    permalink.href = url.search + url.hash;
    permalink.textContent = release.version;
    heading.append(permalink);
    article.append(heading);
    if (release.introduction) {
      const intro = document.createElement("p");
      intro.lang = release.introduction[language] ? language : "en";
      intro.dir = intro.lang === "ar" ? "rtl" : "ltr";
      intro.className = "changelog-introduction";
      intro.textContent = release.introduction[intro.lang];
      article.append(intro);
    }

    const list = document.createElement("ol");
    for (const highlight of release.highlights) {
      const notesLocale = highlight.localizations[language] ? language : "en";
      const notes = highlight.localizations[notesLocale];
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const detail = document.createElement("p");
      title.textContent = notes.title;
      detail.textContent = highlight.websiteDetails?.[notesLocale] ?? notes.detail;
      item.lang = notesLocale;
      item.dir = notesLocale === "ar" ? "rtl" : "ltr";
      item.append(title, detail);
      list.append(item);
    }
    article.append(list);
    if (release.libraryUpdates) article.append(libraryUpdatesSection(release.libraryUpdates));
    return article;
  }

  function render() {
    const labels = text[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = labels.title + " — PythonIDE";
    byID("changelog-home").href = language.startsWith("zh") ? "/" : "/?lang=en";
    byID("changelog-title").textContent = labels.title;
    byID("changelog-language-label").textContent = labels.language;
    byID("changelog-version-label").textContent = labels.version;
    byID("changelog-all-versions").textContent = labels.all;
    languageSelect.value = language;
    status.textContent = releases ? "" : failed ? labels.failed : labels.loading;
    retry.textContent = labels.retry;
    retry.hidden = !failed;
    if (releases) {
      releaseList.replaceChildren(...releases.map(releaseArticle));
      syncSelectedVersion(true);
    }
  }

  async function load() {
    failed = false;
    render();
    try {
      const response = await fetch("/changelog/releases.json", { cache: "no-cache" });
      if (!response.ok) throw new Error("Release history is unavailable");
      const archive = await response.json();
      if (archive.schemaVersion !== 1 || !Array.isArray(archive.releases) || !archive.releases.length) {
        throw new Error("Invalid release history");
      }
      releases = archive.releases;
      render();
      for (const release of releases) {
        versionSelect.add(new Option(release.version, "v" + release.version));
      }
      byID("changelog-jump").hidden = false;
      syncSelectedVersion();
    } catch {
      releases = undefined;
      failed = true;
      render();
    }
  }

  languageSelect.addEventListener("change", () => {
    language = languageSelect.value;
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
    render();
  });

  versionSelect.addEventListener("change", () => {
    const version = versionSelect.value;
    if (version) {
      location.hash = version;
    } else {
      const url = new URL(location.href);
      url.hash = "";
      history.replaceState(null, "", url);
      syncSelectedVersion();
      window.scrollTo(0, 0);
    }
  });
  window.addEventListener("hashchange", () => syncSelectedVersion(true));
  retry.addEventListener("click", load);
  load();
})();
