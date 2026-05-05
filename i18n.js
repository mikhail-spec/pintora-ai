// PINTORA shared i18n — applied across L1/L2/Tasks (L3 has it inline)
window.PINTORA_I18N = (function() {
  const I18N = {
    ru: {
      "brand":"PINTORA","nav.how":"Как работает","nav.features":"Возможности","nav.pricing":"Тарифы","nav.faq":"FAQ","nav.cta":"Начать",
      "hero.title":"Платежи через Telegram. За 2 минуты.","hero.sub":"Корпоративный приём оплат через бот. PCI DSS Level 1, доступно в 35M+ торговых точек, поддержка 24/7.",
      "hero.cta1":"Запросить демо","hero.cta2":"Документация","hero.strip":"Ключевые метрики",
      "hero.m1":"Торговых точек","hero.m2":"Время до запуска","hero.m3":"Комиссия от","hero.m4":"Uptime SLA","hero.m5":"Стран присутствия",
      "feat.eyebrow":"Возможности","feat.title":"Платёжная инфраструктура полного цикла","feat.sub":"Всё, что нужно бизнесу: от приёма карт до фрод-защиты и SLA.",
      "feat.b1.t":"Приём в 80+ странах","feat.b1.p":"Карты, СБП, Apple/Google Pay, банковские переводы, USDC/USDT.",
      "feat.b2.t":"PCI DSS Level 1","feat.b2.p":"Шифрование банковских данных, отдельная инфраструктура.",
      "feat.b3.t":"AI-фрод защита","feat.b3.p":"94% атак ловятся за 3 мс. Ложные срабатывания возмещаем.",
      "feat.b4.t":"Аналитика и отчёты","feat.b4.p":"Когорты, воронки, причины отказов, экспорт в DWH.",
      "feat.b5.t":"Подписки и retry","feat.b5.p":"Триалы, retry, dunning. Спасает 38% от churn.",
      "feat.b6.t":"Webhooks & API","feat.b6.p":"REST API + signed events. Open-source SDK на GitHub.",
      "how.eyebrow":"Как работает","how.title":"Три шага до первой оплаты",
      "how.s1.t":"Запустите бота","how.s1.p":"Откройте @pintora_bot, нажмите Start. KYC за 90 секунд.",
      "how.s2.t":"Назовите сумму","how.s2.p":"Бот создаёт ссылку на оплату. Клиент платит как удобно.",
      "how.s3.t":"Получите деньги","how.s3.p":"Зачисление в течение 1 рабочего дня.",
      "price.eyebrow":"Тарифы","price.title":"Прозрачные тарифы без сюрпризов","price.month":"/мес","price.popular":"Популярный","price.custom":"Custom",
      "price.p1.n":"Starter","price.p1.d":"Для малого бизнеса.","price.p1.f1":"0.9% + 30 ₽ за транзакцию","price.p1.f2":"Все способы оплаты","price.p1.f3":"До 500K ₽ оборота",
      "price.p2.n":"Growth","price.p2.d":"Для масштабирования.","price.p2.f1":"0.4% за транзакцию","price.p2.f2":"Расширенная аналитика","price.p2.f3":"Поддержка 1 час",
      "price.p3.n":"Enterprise","price.p3.d":"Для платформ.","price.p3.f1":"Interchange++ pricing","price.p3.f2":"SLA + uptime credits","price.p3.f3":"24/7 поддержка",
      "price.cta1":"Начать","price.cta2":"Связаться","price.cta3":"Обсудить",
      "cta.title":"Запросите демо","cta.sub":"15-минутный созвон с архитектором решения. Покажем интеграцию под ваши процессы.","cta.btn":"Записаться на демо",
      "foot.terms":"Terms","foot.privacy":"Privacy","foot.contact":"Контакты",
      // L2
      "l2.title":"Платежи. <span class='neon'>Из бота.</span>","l2.sub":"Принимай оплату в Telegram через 2 минуты. 35M+ торговых точек.",
      "l2.cta":"Запустить бота",
      // Tasks
      "tasks.title":"Анализ и план PINTORA","tasks.sub":"Что сделано, что критично, что в очереди.",
    },
    en: {
      "brand":"PINTORA","nav.how":"How","nav.features":"Features","nav.pricing":"Pricing","nav.faq":"FAQ","nav.cta":"Get started",
      "hero.title":"Payments through Telegram. In 2 minutes.","hero.sub":"Enterprise-grade payment acceptance through a bot. PCI DSS Level 1, 35M+ merchant points worldwide, 24/7 support.",
      "hero.cta1":"Request a demo","hero.cta2":"Documentation","hero.strip":"Key metrics",
      "hero.m1":"Merchant points","hero.m2":"Time to launch","hero.m3":"Fees from","hero.m4":"Uptime SLA","hero.m5":"Countries",
      "feat.eyebrow":"Features","feat.title":"Full-cycle payments infrastructure","feat.sub":"Everything a business needs: from card acceptance to fraud defense and SLA.",
      "feat.b1.t":"Accept in 80+ countries","feat.b1.p":"Cards, instant transfers, Apple/Google Pay, bank wires, USDC/USDT.",
      "feat.b2.t":"PCI DSS Level 1","feat.b2.p":"Bank-grade encryption on dedicated infrastructure.",
      "feat.b3.t":"AI fraud defense","feat.b3.p":"94% caught in 3 ms. False positives reimbursed.",
      "feat.b4.t":"Analytics & reports","feat.b4.p":"Cohorts, funnels, decline reasons, DWH export.",
      "feat.b5.t":"Subscriptions & retry","feat.b5.p":"Trials, retries, dunning. Saves 38% of churn.",
      "feat.b6.t":"Webhooks & API","feat.b6.p":"REST API + signed events. Open-source SDKs on GitHub.",
      "how.eyebrow":"How it works","how.title":"Three steps to your first payment",
      "how.s1.t":"Launch the bot","how.s1.p":"Open @pintora_bot, tap Start. KYC in 90 seconds.",
      "how.s2.t":"Name the amount","how.s2.p":"Bot creates the payment link. Customer pays however they prefer.",
      "how.s3.t":"Get the money","how.s3.p":"Settled in 1 business day.",
      "price.eyebrow":"Pricing","price.title":"Transparent pricing, no surprises","price.month":"/mo","price.popular":"Popular","price.custom":"Custom",
      "price.p1.n":"Starter","price.p1.d":"For small business.","price.p1.f1":"0.9% + $0.30 per transaction","price.p1.f2":"All payment methods","price.p1.f3":"Up to $5K monthly volume",
      "price.p2.n":"Growth","price.p2.d":"For scaling.","price.p2.f1":"0.4% per transaction","price.p2.f2":"Advanced analytics","price.p2.f3":"1-hour support",
      "price.p3.n":"Enterprise","price.p3.d":"For platforms.","price.p3.f1":"Interchange++ pricing","price.p3.f2":"SLA + uptime credits","price.p3.f3":"24/7 support",
      "price.cta1":"Start","price.cta2":"Contact us","price.cta3":"Discuss",
      "cta.title":"Request a demo","cta.sub":"15-minute call with a solutions architect. We'll show integration tailored to your processes.","cta.btn":"Book a demo",
      "foot.terms":"Terms","foot.privacy":"Privacy","foot.contact":"Contact",
      "l2.title":"Payments. <span class='neon'>From a bot.</span>","l2.sub":"Accept payments in Telegram in 2 minutes. 35M+ merchant points.",
      "l2.cta":"Launch the bot",
      "tasks.title":"PINTORA — analysis & roadmap","tasks.sub":"What's done, what's critical, what's queued.",
    },
    es: {
      "brand":"PINTORA","nav.how":"Cómo","nav.features":"Funciones","nav.pricing":"Precios","nav.faq":"FAQ","nav.cta":"Empezar",
      "hero.title":"Pagos por Telegram. En 2 minutos.","hero.sub":"Aceptación de pagos empresarial a través de un bot. PCI DSS Nivel 1, 35M+ puntos de venta en el mundo, soporte 24/7.",
      "hero.cta1":"Pedir demo","hero.cta2":"Documentación","hero.strip":"Métricas clave",
      "hero.m1":"Puntos de venta","hero.m2":"Tiempo de lanzamiento","hero.m3":"Comisión desde","hero.m4":"Uptime SLA","hero.m5":"Países",
      "feat.eyebrow":"Funciones","feat.title":"Infraestructura de pagos de ciclo completo","feat.sub":"Todo lo que un negocio necesita: desde aceptación de tarjetas hasta antifraude y SLA.",
      "feat.b1.t":"Acepta en 80+ países","feat.b1.p":"Tarjetas, transferencias instantáneas, Apple/Google Pay, transferencias bancarias, USDC/USDT.",
      "feat.b2.t":"PCI DSS Nivel 1","feat.b2.p":"Cifrado bancario, infraestructura dedicada.",
      "feat.b3.t":"Antifraude IA","feat.b3.p":"94% detectados en 3 ms. Falsos positivos reembolsados.",
      "feat.b4.t":"Analítica e informes","feat.b4.p":"Cohortes, embudos, motivos de rechazo, exportación a DWH.",
      "feat.b5.t":"Suscripciones y retry","feat.b5.p":"Pruebas, reintentos, dunning. Recupera 38% del churn.",
      "feat.b6.t":"Webhooks y API","feat.b6.p":"REST API + eventos firmados. SDKs open-source en GitHub.",
      "how.eyebrow":"Cómo funciona","how.title":"Tres pasos hasta el primer pago",
      "how.s1.t":"Lanza el bot","how.s1.p":"Abre @pintora_bot, pulsa Start. KYC en 90 segundos.",
      "how.s2.t":"Indica el importe","how.s2.p":"El bot crea el enlace de pago. El cliente paga como prefiera.",
      "how.s3.t":"Recibe el dinero","how.s3.p":"Liquidación en 1 día hábil.",
      "price.eyebrow":"Precios","price.title":"Precios transparentes, sin sorpresas","price.month":"/mes","price.popular":"Popular","price.custom":"Custom",
      "price.p1.n":"Starter","price.p1.d":"Para pequeñas empresas.","price.p1.f1":"0,9% + 0,30 € por transacción","price.p1.f2":"Todos los métodos","price.p1.f3":"Hasta 5K € de volumen",
      "price.p2.n":"Growth","price.p2.d":"Para crecer.","price.p2.f1":"0,4% por transacción","price.p2.f2":"Analítica avanzada","price.p2.f3":"Soporte 1 h",
      "price.p3.n":"Enterprise","price.p3.d":"Para plataformas.","price.p3.f1":"Interchange++","price.p3.f2":"SLA + créditos uptime","price.p3.f3":"Soporte 24/7",
      "price.cta1":"Empezar","price.cta2":"Contactar","price.cta3":"Hablar",
      "cta.title":"Pide una demo","cta.sub":"Llamada de 15 minutos con un arquitecto. Te mostramos la integración adaptada a tus procesos.","cta.btn":"Reservar demo",
      "foot.terms":"Términos","foot.privacy":"Privacidad","foot.contact":"Contacto",
      "l2.title":"Pagos. <span class='neon'>Desde un bot.</span>","l2.sub":"Acepta pagos en Telegram en 2 minutos. 35M+ puntos de venta.",
      "l2.cta":"Lanzar el bot",
      "tasks.title":"PINTORA — análisis y hoja de ruta","tasks.sub":"Lo hecho, lo crítico, lo pendiente.",
    }
  };

  function apply(lang) {
    const dict = I18N[lang] || I18N.ru;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('pintora-lang', lang);
  }

  return { apply, dict: I18N };
})();
