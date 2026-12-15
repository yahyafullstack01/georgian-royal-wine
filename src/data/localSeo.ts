import type { Locale } from "@/lib/i18n/translations";

export type SeoFaq = { question: string; answer: string };
export type SeoSection = { heading: string; paragraphs: string[] };

export type LocalizedSeoCopy = {
  title: string;
  description: string;
  lead: string;
  eyebrow: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
};

export type CityPage = {
  slug: string;
  name: string;
  locales: Record<Locale, LocalizedSeoCopy>;
};

export type GuidePage = {
  slug: string;
  locales: Record<Locale, LocalizedSeoCopy>;
};

export type SeoUiCopy = {
  faqTitle: string;
  shopCta: string;
  contactCta: string;
  citiesNav: string;
  guidesNav: string;
  wineIn: string;
  morePages: string;
};

export type SeoIndexCopy = {
  cityTitle: string;
  citySubtitle: string;
  guidesTitle: string;
  guidesSubtitle: string;
};

export const seoUi: Record<Locale, SeoUiCopy> = {
  "es": {
    "faqTitle": "Preguntas frecuentes",
    "shopCta": "Ver tienda",
    "contactCta": "Contacto",
    "citiesNav": "Entrega en España",
    "guidesNav": "Guías",
    "wineIn": "Vino en {city}",
    "morePages": "Más páginas"
  },
  "en": {
    "faqTitle": "Frequently asked questions",
    "shopCta": "Shop wines",
    "contactCta": "Contact",
    "citiesNav": "Delivery in Spain",
    "guidesNav": "Guides",
    "wineIn": "Wine in {city}",
    "morePages": "More pages"
  },
  "ru": {
    "faqTitle": "Частые вопросы",
    "shopCta": "В магазин",
    "contactCta": "Контакты",
    "citiesNav": "Доставка по Испании",
    "guidesNav": "Гиды",
    "wineIn": "Вино в {city}",
    "morePages": "Ещё страницы"
  },
  "fr": {
    "faqTitle": "Questions fréquentes",
    "shopCta": "Voir la boutique",
    "contactCta": "Contact",
    "citiesNav": "Livraison en Espagne",
    "guidesNav": "Guides",
    "wineIn": "Vin à {city}",
    "morePages": "Plus de pages"
  },
  "uk": {
    "faqTitle": "Часті запитання",
    "shopCta": "До магазину",
    "contactCta": "Контакти",
    "citiesNav": "Доставка Іспанією",
    "guidesNav": "Гіди",
    "wineIn": "Вино в {city}",
    "morePages": "Інші сторінки"
  },
  "bg": {
    "faqTitle": "Често задавани въпроси",
    "shopCta": "Към магазина",
    "contactCta": "Контакт",
    "citiesNav": "Доставка в Испания",
    "guidesNav": "Ръководства",
    "wineIn": "Вино в {city}",
    "morePages": "Още страници"
  }
};

export const seoIndex: Record<Locale, SeoIndexCopy> = {
  "es": {
    "cityTitle": "Vino georgiano en España",
    "citySubtitle": "Entrega desde Torrevieja a las ciudades donde más nos piden Saperavi, Kindzmarauli y qvevri.",
    "guidesTitle": "Guías",
    "guidesSubtitle": "Textos cortos para elegir botella y entender el envío en España."
  },
  "en": {
    "cityTitle": "Georgian wine in Spain",
    "citySubtitle": "Delivery from Torrevieja to the cities that order Saperavi, Kindzmarauli and qvevri most.",
    "guidesTitle": "Guides",
    "guidesSubtitle": "Short guides to choose a bottle and understand shipping in Spain."
  },
  "ru": {
    "cityTitle": "Грузинское вино в Испании",
    "citySubtitle": "Доставка из Торревьехи в города, где чаще всего заказывают Саперави, Киндзмараули и квеври.",
    "guidesTitle": "Гиды",
    "guidesSubtitle": "Короткие тексты, чтобы выбрать бутылку и понять доставку по Испании."
  },
  "fr": {
    "cityTitle": "Vin géorgien en Espagne",
    "citySubtitle": "Livraison depuis Torrevieja vers les villes qui commandent le plus Saperavi, Kindzmarauli et qvevri.",
    "guidesTitle": "Guides",
    "guidesSubtitle": "Textes courts pour choisir une bouteille et comprendre la livraison en Espagne."
  },
  "uk": {
    "cityTitle": "Грузинське вино в Іспанії",
    "citySubtitle": "Доставка з Торрев'єхи до міст, де найчастіше замовляють Сапераві, Кіндзмараулі та квеврі.",
    "guidesTitle": "Гіди",
    "guidesSubtitle": "Короткі тексти, щоб обрати пляшку й зрозуміти доставку Іспанією."
  },
  "bg": {
    "cityTitle": "Грузинско вино в Испания",
    "citySubtitle": "Доставка от Торревьеха до градовете, където най-често поръчват Саперави, Киндзмараули и квеври.",
    "guidesTitle": "Ръководства",
    "guidesSubtitle": "Кратки текстове за избор на бутилка и разбиране на доставката в Испания."
  }
};

export const deliveryFaqsByLocale: Record<Locale, SeoFaq[]> = {
  "es": [
    {
      "question": "¿La entrega gratuita es solo en España?",
      "answer": "Sí. A partir de 1 caja la entrega es gratuita solo en España. El envío a Europa se confirma aparte."
    },
    {
      "question": "¿Cuánto cuesta la entrega en Torrevieja?",
      "answer": "1–4 botellas en Torrevieja cuestan 3 €. Desde 1 caja, la entrega es gratuita en España e incluye un sacacorchos."
    },
    {
      "question": "¿En cuánto tiempo llega el vino?",
      "answer": "En España, la entrega está prevista en 48 horas laborables."
    }
  ],
  "en": [
    {
      "question": "Is free delivery only in Spain?",
      "answer": "Yes. From one box, delivery is free in Spain only. Shipping to Europe is confirmed separately."
    },
    {
      "question": "How much is delivery in Torrevieja?",
      "answer": "1–4 bottles in Torrevieja cost €3. From one box, delivery in Spain is free and includes a corkscrew."
    },
    {
      "question": "How long does the wine take to arrive?",
      "answer": "In Spain, delivery is expected within 48 working hours."
    }
  ],
  "ru": [
    {
      "question": "Бесплатная доставка только по Испании?",
      "answer": "Да. От 1 коробки доставка бесплатна только по Испании. Доставка в Европу подтверждается отдельно."
    },
    {
      "question": "Сколько стоит доставка в Торревьехе?",
      "answer": "1–4 бутылки в Торревьехе — 3 €. От 1 коробки доставка по Испании бесплатная и включает штопор."
    },
    {
      "question": "Как быстро приедет вино?",
      "answer": "По Испании — в течение 48 рабочих часов."
    }
  ],
  "fr": [
    {
      "question": "La livraison gratuite est-elle seulement en Espagne ?",
      "answer": "Oui. Dès 1 caisse, la livraison est gratuite en Espagne uniquement. L'Europe est confirmée à part."
    },
    {
      "question": "Combien coûte la livraison à Torrevieja ?",
      "answer": "1–4 bouteilles à Torrevieja coûtent 3 €. Dès 1 caisse, livraison gratuite en Espagne avec tire-bouchon."
    },
    {
      "question": "En combien de temps arrive le vin ?",
      "answer": "En Espagne, livraison prévue sous 48 h ouvrées."
    }
  ],
  "uk": [
    {
      "question": "Безкоштовна доставка лише Іспанією?",
      "answer": "Так. Від 1 коробки доставка безкоштовна лише Іспанією. Європа підтверджується окремо."
    },
    {
      "question": "Скільки коштує доставка в Торрев'єсі?",
      "answer": "1–4 пляшки в Торрев'єсі — 3 €. Від 1 коробки доставка Іспанією безкоштовна і включає штопор."
    },
    {
      "question": "За скільки приїде вино?",
      "answer": "Іспанією — протягом 48 робочих годин."
    }
  ],
  "bg": [
    {
      "question": "Безплатната доставка само в Испания ли е?",
      "answer": "Да. От 1 каса доставката е безплатна само в Испания. Европа се потвърждава отделно."
    },
    {
      "question": "Колко струва доставката в Торревьеха?",
      "answer": "1–4 бутилки в Торревьеха струват 3 €. От 1 каса доставката в Испания е безплатна и включва тирбушон."
    },
    {
      "question": "За колко време пристига виното?",
      "answer": "В Испания доставката е до 48 работни часа."
    }
  ]
};

export const cities: CityPage[] = [
  {
    "slug": "torrevieja",
    "name": "Torrevieja",
    "locales": {
      "es": {
        "title": "Comprar vino en Torrevieja | Georgian Royal Wine",
        "description": "Tienda de vino georgiano en Torrevieja (Costa Blanca). Saperavi, Kindzmarauli, qvevri y Rezo's Wine. Entrega local desde 3 €.",
        "lead": "Georgian Royal Wine está en Torrevieja. Desde aquí salen los pedidos a toda España y la entrega local en La Mata, Los Balcones, Aguas Nuevas, Punta Prima y el centro.",
        "eyebrow": "Envío a Torrevieja",
        "sections": [
          {
            "heading": "Tienda de vino en Torrevieja",
            "paragraphs": [
              "La dirección es Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Tel. +34 607 609 474 · sbs@sb-servicio.com.",
              "En Torrevieja, 1–4 botellas cuestan 3 € de entrega. Desde 1 caja, la entrega en España es gratuita e incluye un sacacorchos.",
              "A partir de 1 caja, la entrega es gratuita solo en España, en 48 horas laborables. Europa se cotiza aparte."
            ]
          },
          {
            "heading": "Quién compra vino georgiano en la Costa Blanca",
            "paragraphs": [
              "Torrevieja tiene una comunidad grande de residentes de Rusia, Ucrania, Reino Unido y el norte de Europa. Muchos ya conocen Kindzmarauli, Khvanchkara y Saperavi.",
              "También servimos a particulares españoles y a restaurantes que buscan una carta corta de Georgia."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Hay entrega de vino en Torrevieja?",
            "answer": "Sí. 1–4 botellas cuestan 3 €. Desde 1 caja, entrega gratuita en España."
          },
          {
            "question": "¿Dónde está Georgian Royal Wine?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Tel. +34 607 609 474."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Torrevieja | Georgian Royal Wine",
        "description": "Georgian wine shop in Torrevieja, Costa Blanca. Saperavi, Kindzmarauli, qvevri and Rezo's Wine. Local delivery from €3.",
        "lead": "Georgian Royal Wine is based in Torrevieja. Orders ship across Spain from here, with local delivery to La Mata, Los Balcones, Aguas Nuevas, Punta Prima and the centre.",
        "eyebrow": "Delivery in Torrevieja",
        "sections": [
          {
            "heading": "Wine shop in Torrevieja",
            "paragraphs": [
              "Address: Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Phone +34 607 609 474 · sbs@sb-servicio.com.",
              "In Torrevieja, 1–4 bottles cost €3 to deliver. From one box, delivery in Spain is free and includes a corkscrew.",
              "From one box, delivery is free in Spain only, within 48 working hours. Europe is priced separately."
            ]
          },
          {
            "heading": "Who buys Georgian wine on the Costa Blanca",
            "paragraphs": [
              "Torrevieja has large communities from Russia, Ukraine, the UK and Northern Europe. Many already know Kindzmarauli, Khvanchkara and Saperavi.",
              "We also serve Spanish buyers and restaurants that want a short Georgian list."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine in Torrevieja?",
            "answer": "Yes. 1–4 bottles cost €3. From one box, free delivery in Spain."
          },
          {
            "question": "Where is Georgian Royal Wine?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Phone +34 607 609 474."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Торревьехе | Georgian Royal Wine",
        "description": "Магазин грузинского вина в Торревьехе. Саперави, Киндзмараули, квеври и Rezo's Wine. Доставка по городу от 3 €.",
        "lead": "Georgian Royal Wine — в Торревьехе. Отсюда заказы уходят по всей Испании, а по городу — в Ла Мата, Лос Бальконес, Агуас Нуэвас, Пунта Прима и центр.",
        "eyebrow": "Доставка в Торревьеху",
        "sections": [
          {
            "heading": "Магазин вина в Торревьехе",
            "paragraphs": [
              "Адрес: Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Тел. +34 607 609 474 · sbs@sb-servicio.com.",
              "В Торревьехе 1–4 бутылки — 3 € за доставку. От 1 коробки доставка по Испании бесплатная и включает штопор.",
              "От 1 коробки — бесплатно только по Испании, в течение 48 рабочих часов. Европа — отдельно."
            ]
          },
          {
            "heading": "Кто покупает грузинское вино на Коста-Бланке",
            "paragraphs": [
              "В Торревьехе много жителей из России, Украины, Великобритании и Северной Европы. Многие уже знают Киндзмараули, Хванчкару и Саперави.",
              "Мы также работаем с испанскими покупателями и ресторанами, которым нужна короткая грузинская карта."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Есть ли доставка вина по Торревьехе?",
            "answer": "Да. 1–4 бутылки — 3 €. От 1 коробки бесплатно по Испании."
          },
          {
            "question": "Где находится Georgian Royal Wine?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Тел. +34 607 609 474."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Torrevieja | Georgian Royal Wine",
        "description": "Boutique de vin géorgien à Torrevieja. Saperavi, Kindzmarauli, qvevri et Rezo's Wine. Livraison locale dès 3 €.",
        "lead": "Georgian Royal Wine est basé à Torrevieja. Les commandes partent pour toute l'Espagne, avec livraison locale à La Mata, Los Balcones, Aguas Nuevas, Punta Prima et le centre.",
        "eyebrow": "Livraison à Torrevieja",
        "sections": [
          {
            "heading": "Boutique de vin à Torrevieja",
            "paragraphs": [
              "Adresse : Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Tél. +34 607 609 474 · sbs@sb-servicio.com.",
              "À Torrevieja, 1–4 bouteilles coûtent 3 € de livraison. Dès 1 caisse, la livraison en Espagne est gratuite et inclut un tire-bouchon.",
              "Dès 1 caisse, livraison gratuite en Espagne uniquement, sous 48 h ouvrées. L'Europe est facturée à part."
            ]
          },
          {
            "heading": "Qui achète du vin géorgien sur la Costa Blanca",
            "paragraphs": [
              "Torrevieja accueille de nombreuses communautés russe, ukrainienne, britannique et d'Europe du Nord. Beaucoup connaissent déjà Kindzmarauli, Khvanchkara et Saperavi.",
              "Nous servons aussi des clients espagnols et des restaurants qui veulent une courte carte géorgienne."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Torrevieja ?",
            "answer": "Oui. 1–4 bouteilles coûtent 3 €. Dès 1 caisse, livraison gratuite en Espagne."
          },
          {
            "question": "Où se trouve Georgian Royal Wine ?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Tél. +34 607 609 474."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Торрев'єсі | Georgian Royal Wine",
        "description": "Магазин грузинського вина в Торрев'єсі. Сапераві, Кіндзмараулі, квеврі та Rezo's Wine. Доставка містом від 3 €.",
        "lead": "Georgian Royal Wine — у Торрев'єсі. Звідси замовлення їдуть по всій Іспанії, а містом — у Ла Мата, Лос Бальконес, Агуас Нуевас, Пунта Пріма та центр.",
        "eyebrow": "Доставка в Торрев'єху",
        "sections": [
          {
            "heading": "Магазин вина в Торрев'єсі",
            "paragraphs": [
              "Адреса: Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Тел. +34 607 609 474 · sbs@sb-servicio.com.",
              "У Торрев'єсі 1–4 пляшки — 3 € за доставку. Від 1 коробки доставка Іспанією безкоштовна і включає штопор.",
              "Від 1 коробки — безкоштовно лише по Іспанії, протягом 48 робочих годин. Європа — окремо."
            ]
          },
          {
            "heading": "Хто купує грузинське вино на Коста-Бланці",
            "paragraphs": [
              "У Торрев'єсі багато мешканців з Росії, України, Великої Британії та Північної Європи. Багато хто вже знає Кіндзмараулі, Хванчкару та Сапераві.",
              "Ми також працюємо з іспанськими покупцями та ресторанами, яким потрібна коротка грузинська карта."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи є доставка вина в Торрев'єсі?",
            "answer": "Так. 1–4 пляшки — 3 €. Від 1 коробки безкоштовно Іспанією."
          },
          {
            "question": "Де знаходиться Georgian Royal Wine?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Тел. +34 607 609 474."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Торревьеха | Georgian Royal Wine",
        "description": "Магазин за грузинско вино в Торревьеха. Саперави, Киндзмараули, квеври и Rezo's Wine. Доставка в града от 3 €.",
        "lead": "Georgian Royal Wine е в Торревьеха. Оттук поръчките тръгват за цяла Испания, а в града — към La Mata, Los Balcones, Aguas Nuevas, Punta Prima и центъра.",
        "eyebrow": "Доставка в Торревьеха",
        "sections": [
          {
            "heading": "Магазин за вино в Торревьеха",
            "paragraphs": [
              "Адрес: Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja (Alicante). Тел. +34 607 609 474 · sbs@sb-servicio.com.",
              "В Торревьеха 1–4 бутилки струват 3 € доставка. От 1 каса доставката в Испания е безплатна и включва тирбушон.",
              "От 1 каса — безплатно само в Испания, до 48 работни часа. Европа се ценообразува отделно."
            ]
          },
          {
            "heading": "Кой купува грузинско вино на Коста Бланка",
            "paragraphs": [
              "В Торревьеха има големи общности от Русия, Украйна, Великобритания и Северна Европа. Мнозина вече познават Киндзмараули, Хванчкара и Саперави.",
              "Работим и с испански клиенти и ресторанти, които искат кратка грузинска листа."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Има ли доставка на вино в Торревьеха?",
            "answer": "Да. 1–4 бутилки струват 3 €. От 1 каса — безплатно в Испания."
          },
          {
            "question": "Къде е Georgian Royal Wine?",
            "answer": "Calle Paseo Vistalegre nº8, 6º derecha, 03181 Torrevieja. Тел. +34 607 609 474."
          }
        ]
      }
    }
  },
  {
    "slug": "alicante",
    "name": "Alicante",
    "locales": {
      "es": {
        "title": "Comprar vinos online en Alicante | Georgian Royal Wine",
        "description": "Compra vinos online en Alicante con envío a Elche, Santa Pola y San Juan. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Alicante, Elche, Santa Pola y San Juan desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Alicante",
        "sections": [
          {
            "heading": "Envío de vino a Alicante",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Alicante?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Alicante | Georgian Royal Wine",
        "description": "Georgian wine delivered to Alicante, Elche, Santa Pola and San Juan. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Alicante, Elche, Santa Pola and San Juan from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Alicante",
        "sections": [
          {
            "heading": "Wine delivery to Alicante",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Alicante?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Alicante | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Аликанте, Эльче, Санта-Полу и Сан-Хуан. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Аликанте, Эльче, Санта-Полу и Сан-Хуан со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Alicante",
        "sections": [
          {
            "heading": "Доставка вина в Alicante",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Alicante?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Alicante | Georgian Royal Wine",
        "description": "Vin géorgien livré à Alicante, Elche, Santa Pola et San Juan. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Alicante, Elche, Santa Pola et San Juan depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Alicante",
        "sections": [
          {
            "heading": "Livraison de vin à Alicante",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Alicante ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Alicante | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Аліканте, Ельче, Санта-Полу і Сан-Хуан. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Аліканте, Ельче, Санта-Полу і Сан-Хуан зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Alicante",
        "sections": [
          {
            "heading": "Доставка вина в Alicante",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Alicante?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Alicante | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Аликанте, Елче, Санта Пола и Сан Хуан. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Аликанте, Елче, Санта Пола и Сан Хуан от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Alicante",
        "sections": [
          {
            "heading": "Доставка на вино до Alicante",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Alicante?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "marbella",
    "name": "Marbella",
    "locales": {
      "es": {
        "title": "Comprar vino en Marbella | Georgian Royal Wine",
        "description": "Vino georgiano con envío a Marbella, Puerto Banús, Estepona y San Pedro. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Marbella, Puerto Banús, Estepona y San Pedro desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Marbella",
        "sections": [
          {
            "heading": "Envío de vino a Marbella",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Marbella?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Marbella | Georgian Royal Wine",
        "description": "Georgian wine delivered to Marbella, Puerto Banús, Estepona and San Pedro. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Marbella, Puerto Banús, Estepona and San Pedro from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Marbella",
        "sections": [
          {
            "heading": "Wine delivery to Marbella",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Marbella?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Marbella | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Марбелью, Пуэрто-Банус, Эстепону и Сан-Педро. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Марбелью, Пуэрто-Банус, Эстепону и Сан-Педро со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Marbella",
        "sections": [
          {
            "heading": "Доставка вина в Marbella",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Marbella?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Marbella | Georgian Royal Wine",
        "description": "Vin géorgien livré à Marbella, Puerto Banús, Estepona et San Pedro. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Marbella, Puerto Banús, Estepona et San Pedro depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Marbella",
        "sections": [
          {
            "heading": "Livraison de vin à Marbella",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Marbella ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Marbella | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Марбелью, Пуерто-Банус, Естепону і Сан-Педро. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Марбелью, Пуерто-Банус, Естепону і Сан-Педро зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Marbella",
        "sections": [
          {
            "heading": "Доставка вина в Marbella",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Marbella?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Marbella | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Марбеля, Пуерто Банус, Естепона и Сан Педро. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Марбеля, Пуерто Банус, Естепона и Сан Педро от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Marbella",
        "sections": [
          {
            "heading": "Доставка на вино до Marbella",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Marbella?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "madrid",
    "name": "Madrid",
    "locales": {
      "es": {
        "title": "Comprar vino en Madrid | Georgian Royal Wine",
        "description": "Vino georgiano con envío a Madrid, Chamberí, Salamanca, Tetuán, Las Rozas y Alcobendas. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Madrid, Chamberí, Salamanca, Tetuán, Las Rozas y Alcobendas desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Madrid",
        "sections": [
          {
            "heading": "Envío de vino a Madrid",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Madrid?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Madrid | Georgian Royal Wine",
        "description": "Georgian wine delivered to Madrid, Chamberí, Salamanca, Tetuán, Las Rozas and Alcobendas. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Madrid, Chamberí, Salamanca, Tetuán, Las Rozas and Alcobendas from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Madrid",
        "sections": [
          {
            "heading": "Wine delivery to Madrid",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Madrid?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Madrid | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Мадрид, Чамбери, Саламанку, Тетуан, Лас-Росас и Алькобендас. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Мадрид, Чамбери, Саламанку, Тетуан, Лас-Росас и Алькобендас со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Madrid",
        "sections": [
          {
            "heading": "Доставка вина в Madrid",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Madrid?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Madrid | Georgian Royal Wine",
        "description": "Vin géorgien livré à Madrid, Chamberí, Salamanca, Tetuán, Las Rozas et Alcobendas. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Madrid, Chamberí, Salamanca, Tetuán, Las Rozas et Alcobendas depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Madrid",
        "sections": [
          {
            "heading": "Livraison de vin à Madrid",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Madrid ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Madrid | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Мадрид, Чамбері, Саламанку, Тетуан, Лас-Росас і Алькобендас. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Мадрид, Чамбері, Саламанку, Тетуан, Лас-Росас і Алькобендас зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Madrid",
        "sections": [
          {
            "heading": "Доставка вина в Madrid",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Madrid?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Madrid | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Мадрид, Чамбери, Саламанка, Тетуан, Лас Росас и Алкобендас. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Мадрид, Чамбери, Саламанка, Тетуан, Лас Росас и Алкобендас от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Madrid",
        "sections": [
          {
            "heading": "Доставка на вино до Madrid",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Madrid?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "barcelona",
    "name": "Barcelona",
    "locales": {
      "es": {
        "title": "Comprar vino en Barcelona | Georgian Royal Wine",
        "description": "Vino georgiano con envío a Barcelona, Hospitalet, Badalona y el Maresme. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Barcelona, Hospitalet, Badalona y el Maresme desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Barcelona",
        "sections": [
          {
            "heading": "Envío de vino a Barcelona",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Barcelona?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Barcelona | Georgian Royal Wine",
        "description": "Georgian wine delivered to Barcelona, Hospitalet, Badalona and the Maresme. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Barcelona, Hospitalet, Badalona and the Maresme from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Barcelona",
        "sections": [
          {
            "heading": "Wine delivery to Barcelona",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Barcelona?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Barcelona | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Барселону, Оспиталет, Бадалону и Маресме. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Барселону, Оспиталет, Бадалону и Маресме со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Barcelona",
        "sections": [
          {
            "heading": "Доставка вина в Barcelona",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Barcelona?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Barcelona | Georgian Royal Wine",
        "description": "Vin géorgien livré à Barcelone, Hospitalet, Badalone et le Maresme. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Barcelone, Hospitalet, Badalone et le Maresme depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Barcelona",
        "sections": [
          {
            "heading": "Livraison de vin à Barcelona",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Barcelona ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Barcelona | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Барселону, Оспіталет, Бадалону і Маресме. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Барселону, Оспіталет, Бадалону і Маресме зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Barcelona",
        "sections": [
          {
            "heading": "Доставка вина в Barcelona",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Barcelona?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Barcelona | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Барселона, Хоспиталет, Бадалона и Маресме. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Барселона, Хоспиталет, Бадалона и Маресме от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Barcelona",
        "sections": [
          {
            "heading": "Доставка на вино до Barcelona",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Barcelona?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "valencia",
    "name": "Valencia",
    "locales": {
      "es": {
        "title": "Comprar vino en Valencia | Georgian Royal Wine",
        "description": "Vino georgiano con envío a Valencia, Torrent, Paterna y Gandía. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Valencia, Torrent, Paterna y Gandía desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Valencia",
        "sections": [
          {
            "heading": "Envío de vino a Valencia",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Valencia?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Valencia | Georgian Royal Wine",
        "description": "Georgian wine delivered to Valencia, Torrent, Paterna and Gandía. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Valencia, Torrent, Paterna and Gandía from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Valencia",
        "sections": [
          {
            "heading": "Wine delivery to Valencia",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Valencia?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Valencia | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Валенсию, Торрент, Патерну и Гандию. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Валенсию, Торрент, Патерну и Гандию со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Valencia",
        "sections": [
          {
            "heading": "Доставка вина в Valencia",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Valencia?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Valencia | Georgian Royal Wine",
        "description": "Vin géorgien livré à Valence, Torrent, Paterna et Gandía. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Valence, Torrent, Paterna et Gandía depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Valencia",
        "sections": [
          {
            "heading": "Livraison de vin à Valencia",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Valencia ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Valencia | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Валенсію, Торрент, Патерну і Гандію. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Валенсію, Торрент, Патерну і Гандію зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Valencia",
        "sections": [
          {
            "heading": "Доставка вина в Valencia",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Valencia?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Valencia | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Валенсия, Торент, Патерна и Гандия. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Валенсия, Торент, Патерна и Гандия от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Valencia",
        "sections": [
          {
            "heading": "Доставка на вино до Valencia",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Valencia?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "malaga",
    "name": "Málaga",
    "locales": {
      "es": {
        "title": "Vino blanco online en Málaga | Georgian Royal Wine",
        "description": "Compra vino blanco y tinto online en Málaga, con envío a Torremolinos, Fuengirola y Benalmádena. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Málaga, Torremolinos, Fuengirola y Benalmádena desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Málaga",
        "sections": [
          {
            "heading": "Envío de vino a Málaga",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Málaga?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Málaga | Georgian Royal Wine",
        "description": "Georgian wine delivered to Málaga, Torremolinos, Fuengirola and Benalmádena. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Málaga, Torremolinos, Fuengirola and Benalmádena from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Málaga",
        "sections": [
          {
            "heading": "Wine delivery to Málaga",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Málaga?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Málaga | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Малагу, Торремолинос, Фуэнхиролу и Бенальмадену. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Малагу, Торремолинос, Фуэнхиролу и Бенальмадену со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Málaga",
        "sections": [
          {
            "heading": "Доставка вина в Málaga",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Málaga?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Málaga | Georgian Royal Wine",
        "description": "Vin géorgien livré à Malaga, Torremolinos, Fuengirola et Benalmádena. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Malaga, Torremolinos, Fuengirola et Benalmádena depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Málaga",
        "sections": [
          {
            "heading": "Livraison de vin à Málaga",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Málaga ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Málaga | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Малагу, Торремолінос, Фуенхіролу і Бенальмадену. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Малагу, Торремолінос, Фуенхіролу і Бенальмадену зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Málaga",
        "sections": [
          {
            "heading": "Доставка вина в Málaga",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Málaga?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Málaga | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Малага, Торемолинос, Фуенхирола и Беналмадена. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Малага, Торемолинос, Фуенхирола и Беналмадена от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Málaga",
        "sections": [
          {
            "heading": "Доставка на вино до Málaga",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Málaga?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "benidorm",
    "name": "Benidorm",
    "locales": {
      "es": {
        "title": "Comprar vino en Benidorm | Georgian Royal Wine",
        "description": "Vino georgiano con envío a Benidorm, Altea, La Vila Joiosa y la Cala. Entrega gratis en España desde 1 caja.",
        "lead": "Enviamos vino georgiano a Benidorm, Altea, La Vila Joiosa y la Cala desde nuestro almacén en Torrevieja. Plazo habitual en España: 48 horas laborables.",
        "eyebrow": "Envío a Benidorm",
        "sections": [
          {
            "heading": "Envío de vino a Benidorm",
            "paragraphs": [
              "El pedido se prepara en Torrevieja. A partir de 1 caja la entrega es gratuita en España. Por debajo de una caja el coste se confirma al reservar.",
              "Una caja es el formato que más se pide: seis botellas con sacacorchos, y envío gratis en España."
            ]
          },
          {
            "heading": "Qué pedir la primera vez",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o un qvevri ámbar.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Enviáis vino a Benidorm?",
            "answer": "Sí. Desde Torrevieja, con entrega gratuita en España a partir de 1 caja."
          },
          {
            "question": "¿Cuánto tarda el envío?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "Buy wine in Benidorm | Georgian Royal Wine",
        "description": "Georgian wine delivered to Benidorm, Altea, La Vila Joiosa and la Cala. Free delivery in Spain from one box.",
        "lead": "We ship Georgian wine to Benidorm, Altea, La Vila Joiosa and la Cala from our warehouse in Torrevieja. Usual Spain timing: 48 working hours.",
        "eyebrow": "Delivery to Benidorm",
        "sections": [
          {
            "heading": "Wine delivery to Benidorm",
            "paragraphs": [
              "Orders are prepared in Torrevieja. From one box, delivery in Spain is free. Below one box, the cost is confirmed when you order.",
              "A box is the format people order most: six bottles with a corkscrew, and free shipping in Spain."
            ]
          },
          {
            "heading": "What to order first",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you deliver wine to Benidorm?",
            "answer": "Yes. From Torrevieja, with free delivery in Spain from one box."
          },
          {
            "question": "How long does shipping take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Купить вино в Benidorm | Georgian Royal Wine",
        "description": "Грузинское вино с доставкой в Бенидорм, Альтеа, Ла Вила-Хойоса и Ла Кала. Бесплатно по Испании от 1 коробки.",
        "lead": "Доставляем грузинское вино в Бенидорм, Альтеа, Ла Вила-Хойоса и Ла Кала со склада в Торревьехе. Обычно по Испании — 48 рабочих часов.",
        "eyebrow": "Доставка в Benidorm",
        "sections": [
          {
            "heading": "Доставка вина в Benidorm",
            "paragraphs": [
              "Заказ готовят в Торревьехе. От 1 коробки доставка по Испании бесплатная. Меньше коробки — стоимость подтверждаем при заказе.",
              "Коробка — самый частый формат: шесть бутылок со штопором и бесплатная доставка по Испании."
            ]
          },
          {
            "heading": "Что заказать в первый раз",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставляете ли вино в Benidorm?",
            "answer": "Да. Из Торревьехи, бесплатно по Испании от 1 коробки."
          },
          {
            "question": "Сколько идёт доставка?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Acheter du vin à Benidorm | Georgian Royal Wine",
        "description": "Vin géorgien livré à Benidorm, Altea, La Vila Joiosa et la Cala. Livraison gratuite en Espagne dès 1 caisse.",
        "lead": "Nous livrons du vin géorgien à Benidorm, Altea, La Vila Joiosa et la Cala depuis notre entrepôt à Torrevieja. Délai habituel en Espagne : 48 h ouvrées.",
        "eyebrow": "Livraison à Benidorm",
        "sections": [
          {
            "heading": "Livraison de vin à Benidorm",
            "paragraphs": [
              "La commande est préparée à Torrevieja. Dès 1 caisse, livraison gratuite en Espagne. En dessous d'une caisse, le coût est confirmé à la commande.",
              "La caisse est le format le plus demandé : six bouteilles avec tire-bouchon et livraison gratuite en Espagne."
            ]
          },
          {
            "heading": "Que commander la première fois",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin à Benidorm ?",
            "answer": "Oui. Depuis Torrevieja, livraison gratuite en Espagne dès 1 caisse."
          },
          {
            "question": "Combien de temps pour la livraison ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Купити вино в Benidorm | Georgian Royal Wine",
        "description": "Грузинське вино з доставкою в Бенідорм, Альтеа, Ла Віла-Хойоса і Ла Кала. Безкоштовно Іспанією від 1 коробки.",
        "lead": "Доставляємо грузинське вино в Бенідорм, Альтеа, Ла Віла-Хойоса і Ла Кала зі складу в Торрев'єсі. Зазвичай Іспанією — 48 робочих годин.",
        "eyebrow": "Доставка в Benidorm",
        "sections": [
          {
            "heading": "Доставка вина в Benidorm",
            "paragraphs": [
              "Замовлення готують у Торрев'єсі. Від 1 коробки доставка Іспанією безкоштовна. Менше коробки — вартість підтверджуємо при замовленні.",
              "Коробка — найчастіший формат: шість пляшок зі штопором і безкоштовна доставка Іспанією."
            ]
          },
          {
            "heading": "Що замовити вперше",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи доставляєте вино в Benidorm?",
            "answer": "Так. З Торрев'єхи, безкоштовно Іспанією від 1 коробки."
          },
          {
            "question": "Скільки триває доставка?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Купете вино в Benidorm | Georgian Royal Wine",
        "description": "Грузинско вино с доставка до Бенидорм, Алтеа, Ла Вила Хойоса и Ла Кала. Безплатно в Испания от 1 каса.",
        "lead": "Доставяме грузинско вино до Бенидорм, Алтеа, Ла Вила Хойоса и Ла Кала от склада в Торревьеха. Обичайно в Испания: 48 работни часа.",
        "eyebrow": "Доставка до Benidorm",
        "sections": [
          {
            "heading": "Доставка на вино до Benidorm",
            "paragraphs": [
              "Поръчката се подготвя в Торревьеха. От 1 каса доставката в Испания е безплатна. Под една каса цената се потвърждава при поръчка.",
              "Касата е най-често поръчваният формат: шест бутилки с тирбушон и безплатна доставка в Испания."
            ]
          },
          {
            "heading": "Какво да поръчате за първи път",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври.",
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли вино до Benidorm?",
            "answer": "Да. От Торревьеха, безплатно в Испания от 1 каса."
          },
          {
            "question": "Колко време отнема доставката?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  }
];

export const guides: GuidePage[] = [
  {
    "slug": "como-comprar-vino-georgiano-en-espana",
    "locales": {
      "es": {
        "title": "Cómo comprar vino georgiano en España",
        "description": "Cómo pedir vino georgiano online en España: qué botella elegir, cómo funciona la caja y la entrega gratuita desde 1 caja.",
        "lead": "Puede comprar vino georgiano en España sin buscar una bodega importadora. Georgian Royal Wine prepara el pedido en Torrevieja y lo envía a domicilio.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Elija por estilo",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco: Tsinandali, Kisi o qvevri ámbar."
            ]
          },
          {
            "heading": "Botella o caja",
            "paragraphs": [
              "Puede pedir botellas sueltas y cajas en el mismo carrito. La caja: paga cinco, recibe seis, con sacacorchos, y el envío pasa a ser gratuito en España.",
              "En Torrevieja, 1–4 botellas cuestan 3 €. Europa no entra en el envío gratis."
            ]
          },
          {
            "heading": "Cómo se cierra el pedido",
            "paragraphs": [
              "Añada el vino al carrito, pase al checkout y deje nombre, teléfono y dirección. El pedido se confirma por correo. Tel. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿El envío gratis es para toda Europa?",
            "answer": "No. Solo en España desde 1 caja. Europa se cotiza aparte."
          },
          {
            "question": "¿Cuánto tarda?",
            "answer": "En España, 48 horas laborables."
          }
        ]
      },
      "en": {
        "title": "How to buy Georgian wine in Spain",
        "description": "How to order Georgian wine online in Spain: which bottle to choose, how the box works and free delivery from one box.",
        "lead": "You can buy Georgian wine in Spain without hunting for an importer. Georgian Royal Wine prepares the order in Torrevieja and ships it to your door.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Choose by style",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. White: Tsinandali, Kisi or amber qvevri."
            ]
          },
          {
            "heading": "Bottle or box",
            "paragraphs": [
              "You can mix single bottles and boxes in one cart. A box: pay for five, receive six, with a corkscrew, and shipping becomes free in Spain.",
              "In Torrevieja, 1–4 bottles cost €3. Europe is not included in free shipping."
            ]
          },
          {
            "heading": "How the order is confirmed",
            "paragraphs": [
              "Add wine to the cart, go to checkout and leave your name, phone and address. The order is confirmed by email. Phone +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Is free shipping for all of Europe?",
            "answer": "No. Spain only from one box. Europe is priced separately."
          },
          {
            "question": "How long does it take?",
            "answer": "In Spain, 48 working hours."
          }
        ]
      },
      "ru": {
        "title": "Как купить грузинское вино в Испании",
        "description": "Как заказать грузинское вино онлайн в Испании: какую бутылку выбрать, как работает коробка и бесплатная доставка от 1 коробки.",
        "lead": "Купить грузинское вино в Испании можно без поиска импортёра. Georgian Royal Wine готовит заказ в Торревьехе и доставляет на дом.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Выбирайте по стилю",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Белое: Цинандали, Киси или янтарный квеври."
            ]
          },
          {
            "heading": "Бутылка или коробка",
            "paragraphs": [
              "Можно смешивать бутылки и коробки в одной корзине. Коробка: платите за пять, получаете шесть, со штопором, и доставка по Испании становится бесплатной.",
              "В Торревьехе 1–4 бутылки стоят 3 €. Европа не входит в бесплатную доставку."
            ]
          },
          {
            "heading": "Как подтверждается заказ",
            "paragraphs": [
              "Добавьте вино в корзину, перейдите к оформлению и укажите имя, телефон и адрес. Заказ подтверждается по почте. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Бесплатная доставка на всю Европу?",
            "answer": "Нет. Только по Испании от 1 коробки. Европа — отдельно."
          },
          {
            "question": "Сколько ждать?",
            "answer": "По Испании — 48 рабочих часов."
          }
        ]
      },
      "fr": {
        "title": "Comment acheter du vin géorgien en Espagne",
        "description": "Comment commander du vin géorgien en ligne en Espagne : quelle bouteille choisir, comment fonctionne la caisse et la livraison gratuite dès 1 caisse.",
        "lead": "Vous pouvez acheter du vin géorgien en Espagne sans chercher un importateur. Georgian Royal Wine prépare la commande à Torrevieja et la livre à domicile.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Choisissez selon le style",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc : Tsinandali, Kisi ou qvevri ambré."
            ]
          },
          {
            "heading": "Bouteille ou caisse",
            "paragraphs": [
              "Vous pouvez mixer bouteilles et caisses dans le même panier. La caisse : payez cinq, recevez six, avec tire-bouchon, et la livraison devient gratuite en Espagne.",
              "À Torrevieja, 1–4 bouteilles coûtent 3 €. L'Europe n'est pas incluse dans la livraison gratuite."
            ]
          },
          {
            "heading": "Comment la commande est confirmée",
            "paragraphs": [
              "Ajoutez le vin au panier, passez au checkout et laissez nom, téléphone et adresse. La commande est confirmée par e-mail. Tél. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "La livraison gratuite concerne-t-elle toute l'Europe ?",
            "answer": "Non. Espagne uniquement dès 1 caisse. L'Europe est facturée à part."
          },
          {
            "question": "Combien de temps ?",
            "answer": "En Espagne, 48 h ouvrées."
          }
        ]
      },
      "uk": {
        "title": "Як купити грузинське вино в Іспанії",
        "description": "Як замовити грузинське вино онлайн в Іспанії: яку пляшку обрати, як працює коробка і безкоштовна доставка від 1 коробки.",
        "lead": "Купити грузинське вино в Іспанії можна без пошуку імпортера. Georgian Royal Wine готує замовлення в Торрев'єсі й доставляє додому.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Обирайте за стилем",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Біле: Цінандалі, Кісі або бурштиновий квеврі."
            ]
          },
          {
            "heading": "Пляшка чи коробка",
            "paragraphs": [
              "Можна змішувати пляшки й коробки в одному кошику. Коробка: платите за п'ять, отримуєте шість, зі штопором, і доставка Іспанією стає безкоштовною.",
              "У Торрев'єсі 1–4 пляшки коштують 3 €. Європа не входить у безкоштовну доставку."
            ]
          },
          {
            "heading": "Як підтверджується замовлення",
            "paragraphs": [
              "Додайте вино в кошик, перейдіть до оформлення й залиште ім'я, телефон і адресу. Замовлення підтверджується електронною поштою. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Безкоштовна доставка на всю Європу?",
            "answer": "Ні. Лише Іспанією від 1 коробки. Європа — окремо."
          },
          {
            "question": "Скільки чекати?",
            "answer": "Іспанією — 48 робочих годин."
          }
        ]
      },
      "bg": {
        "title": "Как да купите грузинско вино в Испания",
        "description": "Как да поръчате грузинско вино онлайн в Испания: коя бутилка да изберете, как работи касата и безплатната доставка от 1 каса.",
        "lead": "Можете да купите грузинско вино в Испания без да търсите вносител. Georgian Royal Wine подготвя поръчката в Торревьеха и я доставя до дома.",
        "eyebrow": "Ръководство",
        "sections": [
          {
            "heading": "Изберете по стил",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Бяло: Цинандали, Киси или кехлибарено квеври."
            ]
          },
          {
            "heading": "Бутилка или каса",
            "paragraphs": [
              "Можете да комбинирате бутилки и каси в една количка. Касата: плащате пет, получавате шест, с тирбушон, и доставката в Испания става безплатна.",
              "В Торревьеха 1–4 бутилки струват 3 €. Европа не влиза в безплатната доставка."
            ]
          },
          {
            "heading": "Как се потвърждава поръчката",
            "paragraphs": [
              "Добавете виното в количката, преминете към плащане и оставете име, телефон и адрес. Поръчката се потвърждава по имейл. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Безплатната доставка за цяла Европа ли е?",
            "answer": "Не. Само в Испания от 1 каса. Европа се ценообразува отделно."
          },
          {
            "question": "Колко време отнема?",
            "answer": "В Испания — 48 работни часа."
          }
        ]
      }
    }
  },
  {
    "slug": "que-es-el-vino-qvevri",
    "locales": {
      "es": {
        "title": "Qué es el vino qvevri",
        "description": "El qvevri es la tinaja de barro georgiana donde el vino fermenta con los hollejos. Qué sabor tiene y qué botellas hay en GRW.",
        "lead": "Qvevri es la tinaja de barro enterrada en la que, en Georgia, el vino fermenta con pieles y raspón. El resultado suele ser ámbar, tánico y más cercano a un té o a un orejón que a un blanco joven.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Por qué no es un blanco normal",
            "paragraphs": [
              "Un blanco habitual se separa del hollejo pronto. En el qvevri el mosto sigue en contacto con las pieles: color ámbar, tanino y amargor fino."
            ]
          },
          {
            "heading": "Qué botella pedir primero",
            "paragraphs": [
              "Empiece por un blanco qvevri (Kisi o Khikhvi), no por el Saperavi qvevri, que es tinto y más serio. En la tienda use el filtro Qvevri."
            ]
          },
          {
            "heading": "Con qué comerlo en España",
            "paragraphs": [
              "Queso curado, estofados, setas, frutos secos y cocina con nuez. Una caja mixta con dos qvevri es la forma más barata de probar el estilo."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿El qvevri es vino naranja?",
            "answer": "Se parece al vino naranja o ámbar: blanco con pieles. El qvevri añade la tinaja de barro georgiana."
          },
          {
            "question": "¿Tenéis qvevri en stock en España?",
            "answer": "Sí. Se envía desde Torrevieja: gratis en España desde 1 caja."
          }
        ]
      },
      "en": {
        "title": "What is qvevri wine",
        "description": "Qvevri is the Georgian clay vessel where wine ferments with the skins. What it tastes like and which bottles GRW stocks.",
        "lead": "Qvevri is the buried clay vessel in Georgia where wine ferments with skins and stems. The result is often amber, tannic and closer to tea or dried apricot than a young white.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Why it is not a normal white",
            "paragraphs": [
              "A usual white is separated from the skins early. In qvevri the must stays on the skins: amber colour, tannin and a fine bitterness."
            ]
          },
          {
            "heading": "Which bottle to try first",
            "paragraphs": [
              "Start with a white qvevri (Kisi or Khikhvi), not Saperavi qvevri, which is red and more serious. Use the Qvevri filter in the shop."
            ]
          },
          {
            "heading": "What to eat with it in Spain",
            "paragraphs": [
              "Aged cheese, stews, mushrooms, nuts and walnut dishes. A mixed box with two qvevri bottles is the cheapest way to test the style."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Is qvevri orange wine?",
            "answer": "It is close to orange or amber wine: white fermented on skins. Qvevri adds the Georgian clay vessel."
          },
          {
            "question": "Do you stock qvevri in Spain?",
            "answer": "Yes. Shipped from Torrevieja: free in Spain from one box."
          }
        ]
      },
      "ru": {
        "title": "Что такое вино квеври",
        "description": "Квеври — грузинская глиняная амфора, где вино бродит с кожицей. Какой вкус и какие бутылки есть у GRW.",
        "lead": "Квеври — закопанная глиняная амфора в Грузии, где вино бродит с кожицей и гребнями. Часто получается янтарное, танинное вино ближе к чаю или кураге, чем к молодому белому.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Почему это не обычное белое",
            "paragraphs": [
              "Обычное белое рано отделяют от кожицы. В квеври сусло остаётся на кожице: янтарь, танин и тонкая горечь."
            ]
          },
          {
            "heading": "Какую бутылку взять первой",
            "paragraphs": [
              "Начните с белого квеври (Киси или Хишви), а не с Саперави квеври — это красное и более плотное. В магазине фильтр Qvevri."
            ]
          },
          {
            "heading": "С чем пить в Испании",
            "paragraphs": [
              "Выдержанный сыр, тушёное, грибы, орехи и блюда с грецким орехом. Смешанная коробка с двумя квеври — самый дешёвый способ проверить стиль."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Квеври — это оранжевое вино?",
            "answer": "Близко к оранжевому или янтарному вину: белое на кожице. Квеври добавляет грузинскую глиняную амфору."
          },
          {
            "question": "Есть ли квеври на складе в Испании?",
            "answer": "Да. Отправка из Торревьехи: бесплатно по Испании от 1 коробки."
          }
        ]
      },
      "fr": {
        "title": "Qu'est-ce que le vin qvevri",
        "description": "Le qvevri est la jarre d'argile géorgienne où le vin fermente avec les peaux. Goût et bouteilles disponibles chez GRW.",
        "lead": "Le qvevri est la jarre d'argile enterrée en Géorgie où le vin fermente avec peaux et rafles. Le résultat est souvent ambré, tannique, plus proche du thé ou de l'abricot sec qu'un blanc jeune.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Pourquoi ce n'est pas un blanc classique",
            "paragraphs": [
              "Un blanc classique est séparé des peaux tôt. Dans le qvevri, le moût reste au contact des peaux : ambre, tannin et amertume fine."
            ]
          },
          {
            "heading": "Quelle bouteille essayer d'abord",
            "paragraphs": [
              "Commencez par un blanc qvevri (Kisi ou Khikhvi), pas le Saperavi qvevri, plus rouge et plus sérieux. Filtre Qvevri dans la boutique."
            ]
          },
          {
            "heading": "Avec quoi le boire en Espagne",
            "paragraphs": [
              "Fromage affiné, ragoûts, champignons, fruits secs et plats aux noix. Une caisse mixte avec deux qvevri est le moyen le moins cher de tester le style."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Le qvevri est-il un vin orange ?",
            "answer": "Proche du vin orange ou ambré : blanc fermenté sur peaux. Le qvevri ajoute la jarre d'argile géorgienne."
          },
          {
            "question": "Avez-vous du qvevri en stock en Espagne ?",
            "answer": "Oui. Expédié depuis Torrevieja : gratuit en Espagne dès 1 caisse."
          }
        ]
      },
      "uk": {
        "title": "Що таке вино квеврі",
        "description": "Квеврі — грузинська глиняна амфора, де вино бродить зі шкіркою. Який смак і які пляшки є в GRW.",
        "lead": "Квеврі — закопана глиняна амфора в Грузії, де вино бродить зі шкіркою й гребенями. Часто виходить бурштинове, танінне вино ближче до чаю чи кураги, ніж до молодого білого.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Чому це не звичайне біле",
            "paragraphs": [
              "Звичайне біле рано відокремлюють від шкірки. У квеврі сусло лишається на шкірці: бурштин, танін і тонка гіркота."
            ]
          },
          {
            "heading": "Яку пляшку взяти першою",
            "paragraphs": [
              "Почніть із білого квеврі (Кісі або Хіхві), а не з Сапераві квеврі — воно червоне й серйозніше. У магазині фільтр Qvevri."
            ]
          },
          {
            "heading": "З чим пити в Іспанії",
            "paragraphs": [
              "Витриманий сир, тушковане, гриби, горіхи й страви з волоським горіхом. Змішана коробка з двома квеврі — найдешевший спосіб перевірити стиль."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи є квеврі помаранчевим вином?",
            "answer": "Близько до помаранчевого чи бурштинового вина: біле на шкірці. Квеврі додає грузинську глиняну амфору."
          },
          {
            "question": "Чи є квеврі на складі в Іспанії?",
            "answer": "Так. Відправка з Торрев'єхи: безкоштовно Іспанією від 1 коробки."
          }
        ]
      },
      "bg": {
        "title": "Какво е вино квеври",
        "description": "Квеври е грузинската глинена амфора, в която виното ферментира с ципите. Какъв вкус има и кои бутилки има GRW.",
        "lead": "Квеври е заровената глинена амфора в Грузия, в която виното ферментира с ципи и чепки. Резултатът често е кехлибарен, танинов и по-близо до чай или сушени кайсии, отколкото до младо бяло.",
        "eyebrow": "Ръководство",
        "sections": [
          {
            "heading": "Защо не е обикновено бяло",
            "paragraphs": [
              "Обикновеното бяло се отделя от ципите рано. В квеври мъстта остава върху ципите: кехлибар, танин и лека горчивина."
            ]
          },
          {
            "heading": "Коя бутилка да опитате първо",
            "paragraphs": [
              "Започнете с бяло квеври (Киси или Хихви), не със Саперави квеври — то е червено и по-сериозно. В магазина използвайте филтъра Qvevri."
            ]
          },
          {
            "heading": "С какво да го пиете в Испания",
            "paragraphs": [
              "Зряло сирене, яхнии, гъби, ядки и ястия с орех. Смесена каса с две квеври е най-евтиният начин да пробвате стила."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Квеври оранжево вино ли е?",
            "answer": "Близко до оранжево или кехлибарено вино: бяло с ципи. Квеври добавя грузинската глинена амфора."
          },
          {
            "question": "Имате ли квеври на склад в Испания?",
            "answer": "Да. Изпраща се от Торревьеха: безплатно в Испания от 1 каса."
          }
        ]
      }
    }
  },
  {
    "slug": "saperavi-kindzmarauli-khvanchkara",
    "locales": {
      "es": {
        "title": "Saperavi, Kindzmarauli y Khvanchkara",
        "description": "Diferencias entre Saperavi, Kindzmarauli y Khvanchkara para pedir vino georgiano en España.",
        "lead": "Estas tres botellas cubren casi todos los primeros pedidos. Una es seca y dos son semidulces, de zonas distintas de Georgia.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Saperavi",
            "paragraphs": [
              "Uva tinta de Kakheti. Vino seco, oscuro, con ciruela y mora. El tinto para cenar si no busca azúcar."
            ]
          },
          {
            "heading": "Kindzmarauli",
            "paragraphs": [
              "También es Saperavi, pero semidulce, de Kvareli. Se sirve fresco. Es la botella más reconocida fuera de Georgia."
            ]
          },
          {
            "heading": "Khvanchkara",
            "paragraphs": [
              "Semidulce de Racha, con Alexandrouli y Mujuretuli. Más perfumado: rosa y fruta roja. Suele pedirse como la botella de ocasión."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Cuál pido si solo voy a comprar una?",
            "answer": "Saperavi si quiere seco. Kindzmarauli si quiere el semidulce clásico. Khvanchkara si quiere el semidulce más aromático."
          },
          {
            "question": "¿Se pueden mezclar en una caja?",
            "answer": "El carrito permite botellas y cajas. Si quiere una mezcla concreta, escríbala en la nota del pedido."
          }
        ]
      },
      "en": {
        "title": "Saperavi, Kindzmarauli and Khvanchkara",
        "description": "Differences between Saperavi, Kindzmarauli and Khvanchkara when ordering Georgian wine in Spain.",
        "lead": "These three bottles cover almost every first order. One is dry and two are semi-sweet, from different regions of Georgia.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Saperavi",
            "paragraphs": [
              "Red grape from Kakheti. Dry, dark wine with plum and blackberry. The dinner red if you do not want sweetness."
            ]
          },
          {
            "heading": "Kindzmarauli",
            "paragraphs": [
              "Also Saperavi, but semi-sweet, from Kvareli. Serve cool. The bottle most people recognise outside Georgia."
            ]
          },
          {
            "heading": "Khvanchkara",
            "paragraphs": [
              "Semi-sweet from Racha, with Alexandrouli and Mujuretuli. More aromatic: rose and red fruit. Often the special-occasion bottle in the box."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Which one if I only buy one?",
            "answer": "Saperavi if you want dry. Kindzmarauli for the classic semi-sweet. Khvanchkara for the more aromatic semi-sweet."
          },
          {
            "question": "Can I mix them in one box?",
            "answer": "The cart allows bottles and boxes. For a specific mix, write it in the order note."
          }
        ]
      },
      "ru": {
        "title": "Саперави, Киндзмараули и Хванчкара",
        "description": "Разница между Саперави, Киндзмараули и Хванчкарой при заказе грузинского вина в Испании.",
        "lead": "Эти три бутылки закрывают почти все первые заказы. Одна сухая и две полусладкие, из разных зон Грузии.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Саперави",
            "paragraphs": [
              "Красный сорт из Кахетии. Сухое тёмное вино со сливой и ежевикой. Тинто к ужину, если не нужен сахар."
            ]
          },
          {
            "heading": "Киндзмараули",
            "paragraphs": [
              "Тоже Саперави, но полусладкое, из Кварели. Подают охлаждённым. Самая узнаваемая бутылка за пределами Грузии."
            ]
          },
          {
            "heading": "Хванчкара",
            "paragraphs": [
              "Полусладкое из Рачи, из Александроули и Муджуретули. Более ароматное: роза и красные ягоды. Часто «праздничная» бутылка в коробке."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Какую взять, если только одну?",
            "answer": "Саперави — если сухое. Киндзмараули — классическое полусладкое. Хванчкара — более ароматное полусладкое."
          },
          {
            "question": "Можно ли смешать в одной коробке?",
            "answer": "В корзине можно сочетать бутылки и коробки. Конкретную смесь укажите в заметке к заказу."
          }
        ]
      },
      "fr": {
        "title": "Saperavi, Kindzmarauli et Khvanchkara",
        "description": "Différences entre Saperavi, Kindzmarauli et Khvanchkara pour commander du vin géorgien en Espagne.",
        "lead": "Ces trois bouteilles couvrent presque toutes les premières commandes. Une est sèche et deux sont demi-douces, de régions différentes de Géorgie.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Saperavi",
            "paragraphs": [
              "Cépage rouge de Kakheti. Vin sec, sombre, prune et mûre. Le rouge de table si vous ne voulez pas de sucre."
            ]
          },
          {
            "heading": "Kindzmarauli",
            "paragraphs": [
              "Toujours du Saperavi, mais demi-doux, de Kvareli. Servir frais. La bouteille la plus reconnue hors de Géorgie."
            ]
          },
          {
            "heading": "Khvanchkara",
            "paragraphs": [
              "Demi-doux de Racha, Alexandrouli et Mujuretuli. Plus parfumé : rose et fruits rouges. Souvent la bouteille d'occasion dans la caisse."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Laquelle si j'en prends une seule ?",
            "answer": "Saperavi si vous voulez sec. Kindzmarauli pour le demi-doux classique. Khvanchkara pour le demi-doux plus aromatique."
          },
          {
            "question": "Peut-on les mélanger dans une caisse ?",
            "answer": "Le panier permet bouteilles et caisses. Pour un mélange précis, notez-le dans la commande."
          }
        ]
      },
      "uk": {
        "title": "Сапераві, Кіндзмараулі та Хванчкара",
        "description": "Різниця між Сапераві, Кіндзмараулі та Хванчкарою при замовленні грузинського вина в Іспанії.",
        "lead": "Ці три пляшки закривають майже всі перші замовлення. Одна суха і дві напівсолодкі, з різних зон Грузії.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Сапераві",
            "paragraphs": [
              "Червоний сорт з Кахетії. Сухе темне вино зі сливою й ожиною. Червоне до вечері, якщо не потрібен цукор."
            ]
          },
          {
            "heading": "Кіндзмараулі",
            "paragraphs": [
              "Теж Сапераві, але напівсолодке, з Кварелі. Подають охолодженим. Найупізнаваніша пляшка за межами Грузії."
            ]
          },
          {
            "heading": "Хванчкара",
            "paragraphs": [
              "Напівсолодке з Рачі, з Александроулі та Муджуретулі. Більш ароматне: троянда й червоні ягоди. Часто «святкова» пляшка в коробці."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Яку взяти, якщо лише одну?",
            "answer": "Сапераві — якщо сухе. Кіндзмараулі — класичне напівсолодке. Хванчкара — більш ароматне напівсолодке."
          },
          {
            "question": "Чи можна змішати в одній коробці?",
            "answer": "У кошику можна поєднувати пляшки й коробки. Конкретну суміш напишіть у примітці до замовлення."
          }
        ]
      },
      "bg": {
        "title": "Саперави, Киндзмараули и Хванчкара",
        "description": "Разлики между Саперави, Киндзмараули и Хванчкара при поръчка на грузинско вино в Испания.",
        "lead": "Тези три бутилки покриват почти всички първи поръчки. Едната е суха, двете са полусладки, от различни райони на Грузия.",
        "eyebrow": "Ръководство",
        "sections": [
          {
            "heading": "Саперави",
            "paragraphs": [
              "Червен сорт от Кахетия. Сухо, тъмно вино със слива и къпина. Червеното за вечеря, ако не искате захар."
            ]
          },
          {
            "heading": "Киндзмараули",
            "paragraphs": [
              "Също Саперави, но полусладко, от Кварели. Сервира се охладено. Най-разпознаваемата бутилка извън Грузия."
            ]
          },
          {
            "heading": "Хванчкара",
            "paragraphs": [
              "Полусладко от Рача, с Александроули и Муджуретули. По-ароматно: роза и червени плодове. Често специалната бутилка в касата."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Коя да взема, ако е само една?",
            "answer": "Саперави ако искате сухо. Киндзмараули за класическото полусладко. Хванчкара за по-ароматното полусладко."
          },
          {
            "question": "Могат ли да се смесят в една каса?",
            "answer": "Количката позволява бутилки и каси. За конкретна смес я напишете в бележката към поръчката."
          }
        ]
      }
    }
  },
  {
    "slug": "vino-a-domicilio-en-espana",
    "locales": {
      "es": {
        "title": "Vino a domicilio en España: cómo funciona el envío",
        "description": "Cómo funciona la entrega de vino a domicilio en España: zonas, plazos, el envío gratis desde una caja y el coste en Torrevieja.",
        "lead": "Georgian Royal Wine envía vino a domicilio en toda España desde su almacén en Torrevieja. Así son el proceso, los plazos y el coste según dónde viva.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Quién recibe el pedido",
            "paragraphs": [
              "Entregamos en toda España peninsular. En Torrevieja y alrededores suele llegar en 24–48 horas; al resto de España, en 48 horas laborables."
            ]
          },
          {
            "heading": "Cuánto cuesta el envío",
            "paragraphs": [
              "En Torrevieja, 1 a 4 botellas sueltas cuestan 3 € de envío. Desde una caja (6 botellas), la entrega a domicilio es gratuita en toda España.",
              "Fuera de España, el envío a otros países de Europa se cotiza aparte según el destino."
            ]
          },
          {
            "heading": "Qué pasa el día de la entrega",
            "paragraphs": [
              "Confirmamos el pedido por correo o WhatsApp con la fecha estimada. El repartidor entrega en la dirección indicada en el checkout; si no hay nadie, se coordina un nuevo intento por teléfono."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Cuánto tarda la entrega a domicilio?",
            "answer": "En España, 48 horas laborables desde la confirmación del pedido."
          },
          {
            "question": "¿El envío a domicilio es gratis?",
            "answer": "Sí, en toda España al pedir una caja o más. Para 1–4 botellas sueltas en Torrevieja, el coste es de 3 €."
          },
          {
            "question": "¿Entregáis fuera de España?",
            "answer": "Sí, a otros países de Europa, con el coste de envío a confirmar según destino."
          }
        ]
      },
      "en": {
        "title": "Wine home delivery in Spain: how shipping works",
        "description": "How wine home delivery works in Spain: coverage, timing, free shipping from one box, and the cost in Torrevieja.",
        "lead": "Georgian Royal Wine delivers wine to your door anywhere in Spain from its warehouse in Torrevieja. Here is the process, the timing and the cost depending on where you live.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Who gets the order",
            "paragraphs": [
              "We deliver across mainland Spain. In Torrevieja and nearby it usually arrives in 24–48 hours; the rest of Spain, in 48 working hours."
            ]
          },
          {
            "heading": "How much shipping costs",
            "paragraphs": [
              "In Torrevieja, 1 to 4 single bottles cost €3 shipping. From one box (6 bottles), home delivery is free across Spain.",
              "Outside Spain, shipping to other European countries is quoted separately depending on destination."
            ]
          },
          {
            "heading": "What happens on delivery day",
            "paragraphs": [
              "We confirm the order by email or WhatsApp with an estimated date. The courier delivers to the address given at checkout; if no one is home, a new attempt is arranged by phone."
            ]
          }
        ],
        "faqs": [
          {
            "question": "How long does home delivery take?",
            "answer": "In Spain, 48 working hours from order confirmation."
          },
          {
            "question": "Is home delivery free?",
            "answer": "Yes, anywhere in Spain when you order one box or more. For 1–4 single bottles in Torrevieja, the cost is €3."
          },
          {
            "question": "Do you deliver outside Spain?",
            "answer": "Yes, to other European countries, with shipping cost confirmed per destination."
          }
        ]
      },
      "ru": {
        "title": "Доставка вина на дом в Испании: как это работает",
        "description": "Как работает доставка вина на дом в Испании: зоны, сроки, бесплатная доставка от одной коробки и стоимость в Торревьехе.",
        "lead": "Georgian Royal Wine доставляет вино на дом по всей Испании со склада в Торревьехе. Вот как проходит процесс, сроки и стоимость в зависимости от того, где вы живёте.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Кто получает заказ",
            "paragraphs": [
              "Мы доставляем по всей материковой Испании. В Торревьехе и окрестностях обычно доставка занимает 24–48 часов; по остальной Испании — 48 рабочих часов."
            ]
          },
          {
            "heading": "Сколько стоит доставка",
            "paragraphs": [
              "В Торревьехе 1–4 отдельные бутылки стоят 3 € доставки. От одной коробки (6 бутылок) доставка на дом бесплатна по всей Испании.",
              "За пределами Испании доставка в другие страны Европы рассчитывается отдельно в зависимости от направления."
            ]
          },
          {
            "heading": "Что происходит в день доставки",
            "paragraphs": [
              "Мы подтверждаем заказ по почте или WhatsApp с примерной датой. Курьер доставляет по адресу, указанному при оформлении заказа; если никого нет дома, новая попытка согласовывается по телефону."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Сколько занимает доставка на дом?",
            "answer": "По Испании — 48 рабочих часов с момента подтверждения заказа."
          },
          {
            "question": "Доставка на дом бесплатная?",
            "answer": "Да, по всей Испании при заказе от одной коробки. За 1–4 отдельные бутылки в Торревьехе стоимость — 3 €."
          },
          {
            "question": "Доставляете ли за пределы Испании?",
            "answer": "Да, в другие страны Европы, стоимость доставки уточняется по месту назначения."
          }
        ]
      },
      "fr": {
        "title": "Livraison de vin à domicile en Espagne : comment ça marche",
        "description": "Comment fonctionne la livraison de vin à domicile en Espagne : zones, délais, livraison gratuite dès une caisse et coût à Torrevieja.",
        "lead": "Georgian Royal Wine livre du vin à domicile partout en Espagne depuis son entrepôt de Torrevieja. Voici le déroulement, les délais et le coût selon votre lieu de résidence.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Qui reçoit la commande",
            "paragraphs": [
              "Nous livrons dans toute l'Espagne continentale. À Torrevieja et aux alentours, la livraison arrive généralement en 24 à 48 heures ; dans le reste de l'Espagne, en 48 heures ouvrées."
            ]
          },
          {
            "heading": "Combien coûte la livraison",
            "paragraphs": [
              "À Torrevieja, 1 à 4 bouteilles seules coûtent 3 € de livraison. À partir d'une caisse (6 bouteilles), la livraison à domicile est gratuite dans toute l'Espagne.",
              "Hors d'Espagne, la livraison vers d'autres pays d'Europe est devisée séparément selon la destination."
            ]
          },
          {
            "heading": "Ce qui se passe le jour de la livraison",
            "paragraphs": [
              "Nous confirmons la commande par email ou WhatsApp avec une date estimée. Le livreur livre à l'adresse indiquée lors de la commande ; si personne n'est présent, un nouveau passage est organisé par téléphone."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Combien de temps prend la livraison à domicile ?",
            "answer": "En Espagne, 48 heures ouvrées à partir de la confirmation de la commande."
          },
          {
            "question": "La livraison à domicile est-elle gratuite ?",
            "answer": "Oui, partout en Espagne à partir d'une caisse. Pour 1 à 4 bouteilles seules à Torrevieja, le coût est de 3 €."
          },
          {
            "question": "Livrez-vous hors d'Espagne ?",
            "answer": "Oui, vers d'autres pays d'Europe, le coût de livraison étant confirmé selon la destination."
          }
        ]
      },
      "uk": {
        "title": "Доставка вина додому в Іспанії: як це працює",
        "description": "Як працює доставка вина додому в Іспанії: зони, терміни, безкоштовна доставка від однієї коробки та вартість у Торревʼєсі.",
        "lead": "Georgian Royal Wine доставляє вино додому по всій Іспанії зі складу в Торревʼєсі. Ось як проходить процес, терміни та вартість залежно від того, де ви живете.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Хто отримує замовлення",
            "paragraphs": [
              "Ми доставляємо по всій материковій Іспанії. У Торревʼєсі та поруч доставка зазвичай триває 24–48 годин; по решті Іспанії — 48 робочих годин."
            ]
          },
          {
            "heading": "Скільки коштує доставка",
            "paragraphs": [
              "У Торревʼєсі 1–4 окремі пляшки коштують 3 € доставки. Від однієї коробки (6 пляшок) доставка додому безкоштовна по всій Іспанії.",
              "За межами Іспанії доставка в інші країни Європи розраховується окремо залежно від напрямку."
            ]
          },
          {
            "heading": "Що відбувається в день доставки",
            "paragraphs": [
              "Ми підтверджуємо замовлення поштою або через WhatsApp із приблизною датою. Кур'єр доставляє за адресою, вказаною при оформленні замовлення; якщо нікого немає вдома, нова спроба узгоджується телефоном."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Скільки триває доставка додому?",
            "answer": "По Іспанії — 48 робочих годин з моменту підтвердження замовлення."
          },
          {
            "question": "Доставка додому безкоштовна?",
            "answer": "Так, по всій Іспанії при замовленні від однієї коробки. За 1–4 окремі пляшки в Торревʼєсі вартість — 3 €."
          },
          {
            "question": "Чи доставляєте за межі Іспанії?",
            "answer": "Так, в інші країни Європи, вартість доставки уточнюється за місцем призначення."
          }
        ]
      },
      "bg": {
        "title": "Доставка на вино до дома в Испания: как работи",
        "description": "Как работи доставката на вино до дома в Испания: зони, срокове, безплатна доставка от една каса и цена в Торревиеха.",
        "lead": "Georgian Royal Wine доставя вино до дома навсякъде в Испания от склада си в Торревиеха. Ето как протича процесът, сроковете и цената според това къде живеете.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Кой получава поръчката",
            "paragraphs": [
              "Доставяме в цяла континентална Испания. В Торревиеха и околността доставката обикновено отнема 24–48 часа; в останалата част на Испания — 48 работни часа."
            ]
          },
          {
            "heading": "Колко струва доставката",
            "paragraphs": [
              "В Торревиеха 1 до 4 отделни бутилки струват 3 € доставка. От една каса (6 бутилки) доставката до дома е безплатна в цяла Испания.",
              "Извън Испания доставката до други европейски страни се калкулира отделно според дестинацията."
            ]
          },
          {
            "heading": "Какво се случва в деня на доставката",
            "paragraphs": [
              "Потвърждаваме поръчката по имейл или WhatsApp с приблизителна дата. Куриерът доставя на адреса, посочен при поръчката; ако няма никой, нов опит се уговаря по телефона."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Колко време отнема доставката до дома?",
            "answer": "В Испания — 48 работни часа от потвърждението на поръчката."
          },
          {
            "question": "Безплатна ли е доставката до дома?",
            "answer": "Да, навсякъде в Испания при поръчка от една каса или повече. За 1–4 отделни бутилки в Торревиеха цената е 3 €."
          },
          {
            "question": "Доставяте ли извън Испания?",
            "answer": "Да, до други европейски страни, с цена на доставка, потвърдена според дестинацията."
          }
        ]
      }
    }
  },
  {
    "slug": "mejor-vino-georgiano-para-regalar",
    "locales": {
      "es": {
        "title": "Mejor vino georgiano para regalar: guía rápida",
        "description": "Qué vino georgiano regalar según la ocasión: Saperavi, Kindzmarauli o una caja con sacacorchos. Precios y cómo pedirlo en España.",
        "lead": "Elegir vino para regalar es más fácil si sabe si la persona prefiere dulce o seco. Esta guía le ayuda a decidir entre las variedades de Georgian Royal Wine.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Según el gusto de quien lo recibe",
            "paragraphs": [
              "Si no sabe si prefiere dulce o seco, Kindzmarauli es la apuesta más segura: semidulce, suave y el más reconocido fuera de Georgia. Para alguien que bebe tinto seco a diario, Saperavi es la opción natural."
            ]
          },
          {
            "heading": "La caja como regalo",
            "paragraphs": [
              "Una caja de 6 botellas incluye sacacorchos de regalo y envío gratis en España. Se presenta mejor que botellas sueltas y cuesta lo mismo que 5.",
              "Puede mezclar variedades distintas en la misma caja para que quien lo reciba pruebe varias."
            ]
          },
          {
            "heading": "Cómo pedirlo con tiempo",
            "paragraphs": [
              "Pida con 2–3 días de margen antes de la fecha: en España la entrega tarda 48 horas laborables. En las notas del pedido puede indicar que es un regalo y la fecha en la que lo necesita."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Cuál es el vino georgiano más fácil de regalar?",
            "answer": "Kindzmarauli: semidulce, suave y el más conocido internacionalmente."
          },
          {
            "question": "¿Puedo pedir una caja mixta para regalo?",
            "answer": "Sí, puede combinar variedades distintas en una misma caja desde el carrito."
          },
          {
            "question": "¿Puedo indicar que es un regalo al hacer el pedido?",
            "answer": "Sí, escríbalo en el campo de notas del checkout junto con la fecha en la que lo necesita."
          }
        ]
      },
      "en": {
        "title": "Best Georgian wine to give as a gift: quick guide",
        "description": "Which Georgian wine to gift depending on the occasion: Saperavi, Kindzmarauli, or a box with a free corkscrew. Prices and how to order in Spain.",
        "lead": "Choosing wine as a gift is easier once you know whether the person prefers sweet or dry. This guide helps you pick among Georgian Royal Wine's varieties.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Based on the recipient's taste",
            "paragraphs": [
              "If you're not sure whether they prefer sweet or dry, Kindzmarauli is the safest bet: semi-sweet, smooth, and the best known outside Georgia. For someone who drinks dry red daily, Saperavi is the natural choice."
            ]
          },
          {
            "heading": "The box as a gift",
            "paragraphs": [
              "A box of 6 bottles includes a free corkscrew and free shipping in Spain. It presents better than single bottles and costs the same as 5.",
              "You can mix different varieties in the same box so the recipient gets to try several."
            ]
          },
          {
            "heading": "Ordering with enough time",
            "paragraphs": [
              "Order 2–3 days ahead of the date: in Spain delivery takes 48 working hours. In the order notes you can mention it's a gift and the date you need it by."
            ]
          }
        ],
        "faqs": [
          {
            "question": "What is the easiest Georgian wine to gift?",
            "answer": "Kindzmarauli: semi-sweet, smooth, and the most internationally known."
          },
          {
            "question": "Can I order a mixed box as a gift?",
            "answer": "Yes, you can combine different varieties in the same box from the cart."
          },
          {
            "question": "Can I note that it's a gift when ordering?",
            "answer": "Yes, write it in the checkout notes field along with the date you need it by."
          }
        ]
      },
      "ru": {
        "title": "Лучшее грузинское вино в подарок: краткий гид",
        "description": "Какое грузинское вино подарить в зависимости от повода: Саперави, Киндзмараули или коробка со штопором в подарок. Цены и как заказать в Испании.",
        "lead": "Выбрать вино в подарок проще, если знать, предпочитает человек сладкое или сухое. Этот гид поможет выбрать среди вин Georgian Royal Wine.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "В зависимости от вкуса получателя",
            "paragraphs": [
              "Если не знаете, предпочитает ли человек сладкое или сухое, Киндзмараули — самый безопасный выбор: полусладкое, мягкое и самое известное за пределами Грузии. Для тех, кто пьёт сухое красное каждый день, Саперави — естественный выбор."
            ]
          },
          {
            "heading": "Коробка как подарок",
            "paragraphs": [
              "Коробка из 6 бутылок включает штопор в подарок и бесплатную доставку по Испании. Выглядит эффектнее отдельных бутылок и стоит как 5.",
              "Можно смешать разные сорта в одной коробке, чтобы получатель попробовал несколько."
            ]
          },
          {
            "heading": "Как заказать заранее",
            "paragraphs": [
              "Закажите за 2–3 дня до даты: по Испании доставка занимает 48 рабочих часов. В примечании к заказу можно указать, что это подарок, и нужную дату."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Какое грузинское вино проще всего подарить?",
            "answer": "Киндзмараули: полусладкое, мягкое и самое известное на международном уровне."
          },
          {
            "question": "Можно заказать смешанную коробку в подарок?",
            "answer": "Да, можно сочетать разные сорта в одной коробке прямо в корзине."
          },
          {
            "question": "Можно указать, что это подарок, при заказе?",
            "answer": "Да, напишите это в примечании при оформлении заказа вместе с нужной датой."
          }
        ]
      },
      "fr": {
        "title": "Meilleur vin géorgien à offrir : guide rapide",
        "description": "Quel vin géorgien offrir selon l'occasion : Saperavi, Kindzmarauli ou une caisse avec tire-bouchon offert. Prix et comment commander en Espagne.",
        "lead": "Choisir un vin à offrir est plus simple quand on sait si la personne préfère le sec ou le doux. Ce guide vous aide à choisir parmi les variétés de Georgian Royal Wine.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Selon le goût du destinataire",
            "paragraphs": [
              "Si vous ne savez pas si la personne préfère le doux ou le sec, le Kindzmarauli est le choix le plus sûr : demi-doux, souple, et le plus connu hors de Géorgie. Pour quelqu'un qui boit du rouge sec au quotidien, le Saperavi est le choix naturel."
            ]
          },
          {
            "heading": "La caisse comme cadeau",
            "paragraphs": [
              "Une caisse de 6 bouteilles inclut un tire-bouchon offert et la livraison gratuite en Espagne. Elle se présente mieux que des bouteilles seules et coûte le prix de 5.",
              "Vous pouvez mélanger différentes variétés dans la même caisse pour que le destinataire en découvre plusieurs."
            ]
          },
          {
            "heading": "Commander avec de l'avance",
            "paragraphs": [
              "Commandez 2 à 3 jours avant la date : en Espagne, la livraison prend 48 heures ouvrées. Dans les notes de commande, vous pouvez préciser qu'il s'agit d'un cadeau et la date souhaitée."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Quel est le vin géorgien le plus facile à offrir ?",
            "answer": "Le Kindzmarauli : demi-doux, souple, et le plus connu à l'international."
          },
          {
            "question": "Puis-je commander une caisse mixte pour un cadeau ?",
            "answer": "Oui, vous pouvez combiner différentes variétés dans la même caisse depuis le panier."
          },
          {
            "question": "Puis-je préciser que c'est un cadeau lors de la commande ?",
            "answer": "Oui, indiquez-le dans les notes de commande avec la date souhaitée."
          }
        ]
      },
      "uk": {
        "title": "Найкраще грузинське вино в подарунок: короткий гід",
        "description": "Яке грузинське вино подарувати залежно від нагоди: Сапераві, Кіндзмараулі або коробка зі штопором у подарунок. Ціни та як замовити в Іспанії.",
        "lead": "Обрати вино в подарунок простіше, якщо знати, чи людина любить солодке чи сухе. Цей гід допоможе обрати серед вин Georgian Royal Wine.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Залежно від смаку отримувача",
            "paragraphs": [
              "Якщо не знаєте, чи людина любить солодке чи сухе, Кіндзмараулі — найбезпечніший вибір: напівсолодке, м'яке і найвідоміше за межами Грузії. Для того, хто п'є сухе червоне щодня, Сапераві — природний вибір."
            ]
          },
          {
            "heading": "Коробка як подарунок",
            "paragraphs": [
              "Коробка з 6 пляшок включає штопор у подарунок та безкоштовну доставку по Іспанії. Виглядає ефектніше за окремі пляшки і коштує як 5.",
              "Можна поєднати різні сорти в одній коробці, щоб отримувач спробував декілька."
            ]
          },
          {
            "heading": "Як замовити заздалегідь",
            "paragraphs": [
              "Замовляйте за 2–3 дні до дати: по Іспанії доставка триває 48 робочих годин. У примітці до замовлення можна вказати, що це подарунок, та потрібну дату."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Яке грузинське вино найпростіше подарувати?",
            "answer": "Кіндзмараулі: напівсолодке, м'яке і найвідоміше на міжнародному рівні."
          },
          {
            "question": "Чи можна замовити змішану коробку в подарунок?",
            "answer": "Так, можна поєднати різні сорти в одній коробці прямо в кошику."
          },
          {
            "question": "Чи можна вказати, що це подарунок, при замовленні?",
            "answer": "Так, напишіть це в примітці при оформленні замовлення разом із потрібною датою."
          }
        ]
      },
      "bg": {
        "title": "Най-доброто грузинско вино за подарък: кратко ръководство",
        "description": "Кое грузинско вино да подарите според повода: Саперави, Киндзмараули или каса с тирбушон подарък. Цени и как да поръчате в Испания.",
        "lead": "Изборът на вино за подарък е по-лесен, ако знаете дали човекът предпочита сладко или сухо. Това ръководство ви помага да изберете сред сортовете на Georgian Royal Wine.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Според вкуса на получателя",
            "paragraphs": [
              "Ако не сте сигурни дали предпочита сладко или сухо, Киндзмараули е най-сигурният избор: полусладко, меко и най-разпознаваемо извън Грузия. За някой, който пие сухо червено всеки ден, Саперави е естественият избор."
            ]
          },
          {
            "heading": "Касата като подарък",
            "paragraphs": [
              "Каса от 6 бутилки включва тирбушон подарък и безплатна доставка в Испания. Изглежда по-добре от отделни бутилки и струва колкото 5.",
              "Можете да смесите различни сортове в една каса, за да може получателят да опита няколко."
            ]
          },
          {
            "heading": "Поръчка с достатъчно време",
            "paragraphs": [
              "Поръчайте 2–3 дни преди датата: в Испания доставката отнема 48 работни часа. В бележките към поръчката можете да отбележите, че е подарък, и нужната дата."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Кое грузинско вино е най-лесно за подарък?",
            "answer": "Киндзмараули: полусладко, меко и най-познато на международно ниво."
          },
          {
            "question": "Мога ли да поръчам смесена каса за подарък?",
            "answer": "Да, можете да комбинирате различни сортове в една каса направо от количката."
          },
          {
            "question": "Мога ли да отбележа, че е подарък при поръчката?",
            "answer": "Да, напишете го в бележките при плащане заедно с нужната дата."
          }
        ]
      }
    }
  },
  {
    "slug": "georgian-wine-delivery-germany",
    "locales": {
      "es": {
        "title": "Envío de vino georgiano a Alemania",
        "description": "Cómo comprar vino georgiano online y recibirlo en Alemania: qué botella elegir y cómo se confirma el envío desde Torrevieja.",
        "lead": "Georgian Royal Wine envía vino georgiano auténtico desde Torrevieja (España) a Alemania. El pedido se confirma online y el envío se cotiza según su dirección.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Cómo pedir desde Alemania",
            "paragraphs": [
              "Añada las botellas o cajas al carrito y finalice el pedido con su dirección en Alemania. Le confirmaremos por WhatsApp o email el coste exacto de envío y el plazo de entrega antes de procesar el pago."
            ]
          },
          {
            "heading": "Qué vino elegir",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco tradicional: qvevri ámbar o Tsinandali."
            ]
          },
          {
            "heading": "Envío y plazos",
            "paragraphs": [
              "El envío a Alemania se cotiza aparte según el tamaño del pedido y el código postal; no hay un precio fijo publicado. Contáctenos por WhatsApp o email tras añadir el vino al carrito. Tel. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Envían vino georgiano a Alemania?",
            "answer": "Sí. Enviamos desde Torrevieja a Alemania. El coste de envío y el plazo se confirman para su dirección antes de pagar."
          },
          {
            "question": "¿Qué vino georgiano probar primero?",
            "answer": "Para empezar, Saperavi (seco) o Kindzmarauli (semidulce) son las opciones más populares."
          }
        ]
      },
      "en": {
        "title": "Georgian wine delivery to Germany",
        "description": "How to buy Georgian wine online and have it delivered to Germany: which bottle to choose and how shipping from Torrevieja is confirmed.",
        "lead": "Georgian Royal Wine ships authentic Georgian wine from Torrevieja, Spain, to Germany. You order online and we confirm the shipping cost for your address.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "How to order from Germany",
            "paragraphs": [
              "Add bottles or boxes to your cart and check out with your German address. We'll confirm the exact shipping cost and delivery time by WhatsApp or email before you pay."
            ]
          },
          {
            "heading": "Which wine to choose",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. Traditional white: amber qvevri or Tsinandali."
            ]
          },
          {
            "heading": "Shipping and delivery time",
            "paragraphs": [
              "Shipping to Germany is quoted separately based on order size and postcode — there is no fixed published price. Contact us by WhatsApp or email after adding wine to your cart. Phone +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you ship Georgian wine to Germany?",
            "answer": "Yes. We ship from Torrevieja, Spain, to Germany. Shipping cost and delivery time are confirmed for your address before you pay."
          },
          {
            "question": "Which Georgian wine should I try first?",
            "answer": "Saperavi (dry) or Kindzmarauli (semi-sweet) are the most popular starting points."
          }
        ]
      },
      "ru": {
        "title": "Доставка грузинского вина в Германию",
        "description": "Как купить грузинское вино онлайн с доставкой в Германию: какую бутылку выбрать и как подтверждается доставка из Торревьехи.",
        "lead": "Georgian Royal Wine доставляет настоящее грузинское вино из Торревьехи (Испания) в Германию. Заказ оформляется онлайн, стоимость доставки подтверждается для вашего адреса.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Как заказать из Германии",
            "paragraphs": [
              "Добавьте бутылки или коробки в корзину и оформите заказ с немецким адресом. Мы подтвердим точную стоимость доставки и срок по WhatsApp или email перед оплатой."
            ]
          },
          {
            "heading": "Какое вино выбрать",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Традиционное белое: янтарный квеври или Цинандали."
            ]
          },
          {
            "heading": "Доставка и сроки",
            "paragraphs": [
              "Доставка в Германию рассчитывается отдельно, в зависимости от объёма заказа и почтового индекса — фиксированной цены нет. Свяжитесь с нами по WhatsApp или email после добавления вина в корзину. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Вы доставляете грузинское вино в Германию?",
            "answer": "Да. Мы доставляем из Торревьехи в Германию. Стоимость и срок доставки подтверждаются для вашего адреса до оплаты."
          },
          {
            "question": "Какое грузинское вино попробовать первым?",
            "answer": "Саперави (сухое) или Киндзмараули (полусладкое) — самые популярные варианты для начала."
          }
        ]
      },
      "fr": {
        "title": "Livraison de vin géorgien en Allemagne",
        "description": "Comment acheter du vin géorgien en ligne et le recevoir en Allemagne : quelle bouteille choisir et comment l'expédition depuis Torrevieja est confirmée.",
        "lead": "Georgian Royal Wine expédie du vin géorgien authentique depuis Torrevieja (Espagne) vers l'Allemagne. La commande se fait en ligne et le coût d'expédition est confirmé pour votre adresse.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Comment commander depuis l'Allemagne",
            "paragraphs": [
              "Ajoutez des bouteilles ou des caisses à votre panier et validez la commande avec votre adresse en Allemagne. Nous confirmerons le coût exact et le délai de livraison par WhatsApp ou e-mail avant le paiement."
            ]
          },
          {
            "heading": "Quel vin choisir",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc traditionnel : qvevri ambré ou Tsinandali."
            ]
          },
          {
            "heading": "Livraison et délais",
            "paragraphs": [
              "La livraison vers l'Allemagne est facturée séparément selon la taille de la commande et le code postal — il n'y a pas de prix fixe publié. Contactez-nous par WhatsApp ou e-mail après avoir ajouté du vin au panier. Tél. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin géorgien en Allemagne ?",
            "answer": "Oui. Nous expédions depuis Torrevieja vers l'Allemagne. Le coût et le délai sont confirmés pour votre adresse avant le paiement."
          },
          {
            "question": "Quel vin géorgien essayer en premier ?",
            "answer": "Saperavi (sec) ou Kindzmarauli (demi-doux) sont les choix les plus populaires pour débuter."
          }
        ]
      },
      "uk": {
        "title": "Доставка грузинського вина до Німеччини",
        "description": "Як купити грузинське вино онлайн з доставкою до Німеччини: яку пляшку обрати і як підтверджується доставка з Торрев'єси.",
        "lead": "Georgian Royal Wine доставляє справжнє грузинське вино з Торрев'єси (Іспанія) до Німеччини. Замовлення оформлюється онлайн, вартість доставки підтверджується для вашої адреси.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Як замовити з Німеччини",
            "paragraphs": [
              "Додайте пляшки або коробки до кошика і оформіть замовлення з німецькою адресою. Ми підтвердимо точну вартість доставки та термін через WhatsApp або email перед оплатою."
            ]
          },
          {
            "heading": "Яке вино обрати",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Традиційне біле: бурштинове квеврі або Цінандалі."
            ]
          },
          {
            "heading": "Доставка і терміни",
            "paragraphs": [
              "Доставка до Німеччини розраховується окремо, залежно від обсягу замовлення та поштового індексу — фіксованої ціни немає. Зв'яжіться з нами через WhatsApp або email після додавання вина до кошика. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Ви доставляєте грузинське вино до Німеччини?",
            "answer": "Так. Ми доставляємо з Торрев'єси до Німеччини. Вартість і термін доставки підтверджуються для вашої адреси до оплати."
          },
          {
            "question": "Яке грузинське вино спробувати першим?",
            "answer": "Сапераві (сухе) або Кіндзмараулі (напівсолодке) — найпопулярніші варіанти для початку."
          }
        ]
      },
      "bg": {
        "title": "Доставка на грузинско вино до Германия",
        "description": "Как да купите грузинско вино онлайн с доставка до Германия: коя бутилка да изберете и как се потвърждава доставката от Торревьеха.",
        "lead": "Georgian Royal Wine доставя автентично грузинско вино от Торревьеха (Испания) до Германия. Поръчката се прави онлайн, а цената на доставка се потвърждава за вашия адрес.",
        "eyebrow": "Ръководство",
        "sections": [
          {
            "heading": "Как да поръчате от Германия",
            "paragraphs": [
              "Добавете бутилки или каси в количката и завършете поръчката с немски адрес. Ще потвърдим точната цена на доставка и срока по WhatsApp или имейл преди плащане."
            ]
          },
          {
            "heading": "Какво вино да изберете",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Традиционно бяло: кехлибарено квеври или Цинандали."
            ]
          },
          {
            "heading": "Доставка и срокове",
            "paragraphs": [
              "Доставката до Германия се таксува отделно, в зависимост от размера на поръчката и пощенския код — няма фиксирана публикувана цена. Свържете се с нас по WhatsApp или имейл след добавяне на вино в количката. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли грузинско вино до Германия?",
            "answer": "Да. Доставяме от Торревьеха до Германия. Цената и срокът на доставка се потвърждават за вашия адрес преди плащане."
          },
          {
            "question": "Кое грузинско вино да опитам първо?",
            "answer": "Саперави (сухо) или Киндзмараули (полусладко) са най-популярните за начало."
          }
        ]
      }
    }
  },
  {
    "slug": "georgian-wine-delivery-netherlands",
    "locales": {
      "es": {
        "title": "Envío de vino georgiano a los Países Bajos",
        "description": "Cómo comprar vino georgiano online y recibirlo en los Países Bajos: qué botella elegir y cómo se confirma el envío desde Torrevieja.",
        "lead": "Georgian Royal Wine envía vino georgiano auténtico desde Torrevieja (España) a los Países Bajos. El pedido se confirma online y el envío se cotiza según su dirección.",
        "eyebrow": "Guía",
        "sections": [
          {
            "heading": "Cómo pedir desde los Países Bajos",
            "paragraphs": [
              "Añada las botellas o cajas al carrito y finalice el pedido con su dirección en los Países Bajos. Le confirmaremos por WhatsApp o email el coste exacto de envío y el plazo de entrega antes de procesar el pago."
            ]
          },
          {
            "heading": "Qué vino elegir",
            "paragraphs": [
              "Tinto seco: Saperavi o Mukuzani. Semidulce: Kindzmarauli o Khvanchkara. Blanco tradicional: qvevri ámbar o Tsinandali."
            ]
          },
          {
            "heading": "Envío y plazos",
            "paragraphs": [
              "El envío a los Países Bajos se cotiza aparte según el tamaño del pedido y el código postal; no hay un precio fijo publicado. Contáctenos por WhatsApp o email tras añadir el vino al carrito. Tel. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Envían vino georgiano a los Países Bajos?",
            "answer": "Sí. Enviamos desde Torrevieja a los Países Bajos. El coste de envío y el plazo se confirman para su dirección antes de pagar."
          },
          {
            "question": "¿Qué vino georgiano probar primero?",
            "answer": "Para empezar, Saperavi (seco) o Kindzmarauli (semidulce) son las opciones más populares."
          }
        ]
      },
      "en": {
        "title": "Georgian wine delivery to the Netherlands",
        "description": "How to buy Georgian wine online and have it delivered to the Netherlands: which bottle to choose and how shipping from Torrevieja is confirmed.",
        "lead": "Georgian Royal Wine ships authentic Georgian wine from Torrevieja, Spain, to the Netherlands. You order online and we confirm the shipping cost for your address.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "How to order from the Netherlands",
            "paragraphs": [
              "Add bottles or boxes to your cart and check out with your Dutch address. We'll confirm the exact shipping cost and delivery time by WhatsApp or email before you pay."
            ]
          },
          {
            "heading": "Which wine to choose",
            "paragraphs": [
              "Dry red: Saperavi or Mukuzani. Semi-sweet: Kindzmarauli or Khvanchkara. Traditional white: amber qvevri or Tsinandali."
            ]
          },
          {
            "heading": "Shipping and delivery time",
            "paragraphs": [
              "Shipping to the Netherlands is quoted separately based on order size and postcode — there is no fixed published price. Contact us by WhatsApp or email after adding wine to your cart. Phone +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do you ship Georgian wine to the Netherlands?",
            "answer": "Yes. We ship from Torrevieja, Spain, to the Netherlands. Shipping cost and delivery time are confirmed for your address before you pay."
          },
          {
            "question": "Which Georgian wine should I try first?",
            "answer": "Saperavi (dry) or Kindzmarauli (semi-sweet) are the most popular starting points."
          }
        ]
      },
      "ru": {
        "title": "Доставка грузинского вина в Нидерланды",
        "description": "Как купить грузинское вино онлайн с доставкой в Нидерланды: какую бутылку выбрать и как подтверждается доставка из Торревьехи.",
        "lead": "Georgian Royal Wine доставляет настоящее грузинское вино из Торревьехи (Испания) в Нидерланды. Заказ оформляется онлайн, стоимость доставки подтверждается для вашего адреса.",
        "eyebrow": "Гид",
        "sections": [
          {
            "heading": "Как заказать из Нидерландов",
            "paragraphs": [
              "Добавьте бутылки или коробки в корзину и оформите заказ с адресом в Нидерландах. Мы подтвердим точную стоимость доставки и срок по WhatsApp или email перед оплатой."
            ]
          },
          {
            "heading": "Какое вино выбрать",
            "paragraphs": [
              "Сухое красное: Саперави или Мукузани. Полусладкое: Киндзмараули или Хванчкара. Традиционное белое: янтарный квеври или Цинандали."
            ]
          },
          {
            "heading": "Доставка и сроки",
            "paragraphs": [
              "Доставка в Нидерланды рассчитывается отдельно, в зависимости от объёма заказа и почтового индекса — фиксированной цены нет. Свяжитесь с нами по WhatsApp или email после добавления вина в корзину. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Вы доставляете грузинское вино в Нидерланды?",
            "answer": "Да. Мы доставляем из Торревьехи в Нидерланды. Стоимость и срок доставки подтверждаются для вашего адреса до оплаты."
          },
          {
            "question": "Какое грузинское вино попробовать первым?",
            "answer": "Саперави (сухое) или Киндзмараули (полусладкое) — самые популярные варианты для начала."
          }
        ]
      },
      "fr": {
        "title": "Livraison de vin géorgien aux Pays-Bas",
        "description": "Comment acheter du vin géorgien en ligne et le recevoir aux Pays-Bas : quelle bouteille choisir et comment l'expédition depuis Torrevieja est confirmée.",
        "lead": "Georgian Royal Wine expédie du vin géorgien authentique depuis Torrevieja (Espagne) vers les Pays-Bas. La commande se fait en ligne et le coût d'expédition est confirmé pour votre adresse.",
        "eyebrow": "Guide",
        "sections": [
          {
            "heading": "Comment commander depuis les Pays-Bas",
            "paragraphs": [
              "Ajoutez des bouteilles ou des caisses à votre panier et validez la commande avec votre adresse aux Pays-Bas. Nous confirmerons le coût exact et le délai de livraison par WhatsApp ou e-mail avant le paiement."
            ]
          },
          {
            "heading": "Quel vin choisir",
            "paragraphs": [
              "Rouge sec : Saperavi ou Mukuzani. Demi-doux : Kindzmarauli ou Khvanchkara. Blanc traditionnel : qvevri ambré ou Tsinandali."
            ]
          },
          {
            "heading": "Livraison et délais",
            "paragraphs": [
              "La livraison vers les Pays-Bas est facturée séparément selon la taille de la commande et le code postal — il n'y a pas de prix fixe publié. Contactez-nous par WhatsApp ou e-mail après avoir ajouté du vin au panier. Tél. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Livrez-vous du vin géorgien aux Pays-Bas ?",
            "answer": "Oui. Nous expédions depuis Torrevieja vers les Pays-Bas. Le coût et le délai sont confirmés pour votre adresse avant le paiement."
          },
          {
            "question": "Quel vin géorgien essayer en premier ?",
            "answer": "Saperavi (sec) ou Kindzmarauli (demi-doux) sont les choix les plus populaires pour débuter."
          }
        ]
      },
      "uk": {
        "title": "Доставка грузинського вина до Нідерландів",
        "description": "Як купити грузинське вино онлайн з доставкою до Нідерландів: яку пляшку обрати і як підтверджується доставка з Торрев'єси.",
        "lead": "Georgian Royal Wine доставляє справжнє грузинське вино з Торрев'єси (Іспанія) до Нідерландів. Замовлення оформлюється онлайн, вартість доставки підтверджується для вашої адреси.",
        "eyebrow": "Гід",
        "sections": [
          {
            "heading": "Як замовити з Нідерландів",
            "paragraphs": [
              "Додайте пляшки або коробки до кошика і оформіть замовлення з адресою в Нідерландах. Ми підтвердимо точну вартість доставки та термін через WhatsApp або email перед оплатою."
            ]
          },
          {
            "heading": "Яке вино обрати",
            "paragraphs": [
              "Сухе червоне: Сапераві або Мукузані. Напівсолодке: Кіндзмараулі або Хванчкара. Традиційне біле: бурштинове квеврі або Цінандалі."
            ]
          },
          {
            "heading": "Доставка і терміни",
            "paragraphs": [
              "Доставка до Нідерландів розраховується окремо, залежно від обсягу замовлення та поштового індексу — фіксованої ціни немає. Зв'яжіться з нами через WhatsApp або email після додавання вина до кошика. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Ви доставляєте грузинське вино до Нідерландів?",
            "answer": "Так. Ми доставляємо з Торрев'єси до Нідерландів. Вартість і термін доставки підтверджуються для вашої адреси до оплати."
          },
          {
            "question": "Яке грузинське вино спробувати першим?",
            "answer": "Сапераві (сухе) або Кіндзмараулі (напівсолодке) — найпопулярніші варіанти для початку."
          }
        ]
      },
      "bg": {
        "title": "Доставка на грузинско вино до Нидерландия",
        "description": "Как да купите грузинско вино онлайн с доставка до Нидерландия: коя бутилка да изберете и как се потвърждава доставката от Торревьеха.",
        "lead": "Georgian Royal Wine доставя автентично грузинско вино от Торревьеха (Испания) до Нидерландия. Поръчката се прави онлайн, а цената на доставка се потвърждава за вашия адрес.",
        "eyebrow": "Ръководство",
        "sections": [
          {
            "heading": "Как да поръчате от Нидерландия",
            "paragraphs": [
              "Добавете бутилки или каси в количката и завършете поръчката с адрес в Нидерландия. Ще потвърдим точната цена на доставка и срока по WhatsApp или имейл преди плащане."
            ]
          },
          {
            "heading": "Какво вино да изберете",
            "paragraphs": [
              "Сухо червено: Саперави или Мукузани. Полусладко: Киндзмараули или Хванчкара. Традиционно бяло: кехлибарено квеври или Цинандали."
            ]
          },
          {
            "heading": "Доставка и срокове",
            "paragraphs": [
              "Доставката до Нидерландия се таксува отделно, в зависимост от размера на поръчката и пощенския код — няма фиксирана публикувана цена. Свържете се с нас по WhatsApp или имейл след добавяне на вино в количката. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Доставяте ли грузинско вино до Нидерландия?",
            "answer": "Да. Доставяме от Торревьеха до Нидерландия. Цената и срокът на доставка се потвърждават за вашия адрес преди плащане."
          },
          {
            "question": "Кое грузинско вино да опитам първо?",
            "answer": "Саперави (сухо) или Киндзмараули (полусладко) са най-популярните за начало."
          }
        ]
      }
    }
  },
  {
    "slug": "christmas-new-year-wine-offer",
    "locales": {
      "es": {
        "title": "Oferta de Navidad y Año Nuevo: -7% en vino georgiano",
        "description": "Descuento automático del 7% en todo el pedido de vino georgiano durante la Navidad y el Año Nuevo. Sin código, se aplica solo en el carrito.",
        "lead": "Durante la Navidad y el Año Nuevo, Georgian Royal Wine aplica un 7% de descuento automático en todo el pedido — ideal para regalar vino georgiano o preparar las cenas de fiesta.",
        "eyebrow": "Oferta de temporada",
        "sections": [
          {
            "heading": "Cómo funciona el descuento",
            "paragraphs": [
              "El 7% se descuenta automáticamente al añadir vino al carrito y de nuevo en el checkout. No necesita ningún código ni cupón."
            ]
          },
          {
            "heading": "Qué regalar estas fiestas",
            "paragraphs": [
              "Para un regalo con carácter: Saperavi o Mukuzani (tinto seco). Para quien prefiere algo más suave: Kindzmarauli o Khvanchkara (semidulce). Para sorprender: un vino ámbar elaborado en qvevri."
            ]
          },
          {
            "heading": "Entrega antes de las fiestas",
            "paragraphs": [
              "En Torrevieja y el resto de España, el pedido se confirma por email tras el pago. Para fechas ajustadas, contáctenos por WhatsApp o email para confirmar el plazo. Tel. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Necesito un código de descuento?",
            "answer": "No. El 7% se aplica automáticamente en el carrito y en el checkout durante la campaña de Navidad y Año Nuevo."
          },
          {
            "question": "¿El descuento se aplica a todo el catálogo?",
            "answer": "Sí, se aplica sobre el importe total del pedido."
          }
        ]
      },
      "en": {
        "title": "Christmas & New Year offer: -7% on Georgian wine",
        "description": "Automatic 7% discount on every Georgian wine order during Christmas and New Year. No code needed — applied directly in the cart.",
        "lead": "For Christmas and New Year, Georgian Royal Wine applies an automatic 7% discount on the whole order — perfect for a wine gift or stocking up for the holiday table.",
        "eyebrow": "Seasonal offer",
        "sections": [
          {
            "heading": "How the discount works",
            "paragraphs": [
              "The 7% is deducted automatically when you add wine to the cart, and again at checkout. No code or coupon required."
            ]
          },
          {
            "heading": "What to give this holiday season",
            "paragraphs": [
              "For a bold gift: Saperavi or Mukuzani (dry red). For something smoother: Kindzmarauli or Khvanchkara (semi-sweet). To surprise someone: an amber qvevri wine."
            ]
          },
          {
            "heading": "Delivery before the holidays",
            "paragraphs": [
              "In Spain, the order is confirmed by email after payment. For tight deadlines, contact us by WhatsApp or email to confirm timing. Phone +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Do I need a discount code?",
            "answer": "No. The 7% is applied automatically in the cart and at checkout during the Christmas and New Year campaign."
          },
          {
            "question": "Does the discount apply to the whole catalog?",
            "answer": "Yes, it applies to the full order total."
          }
        ]
      },
      "ru": {
        "title": "Новогодняя акция: -7% на грузинское вино",
        "description": "Автоматическая скидка 7% на весь заказ грузинского вина на Рождество и Новый год. Без промокода — применяется прямо в корзине.",
        "lead": "На Рождество и Новый год Georgian Royal Wine автоматически применяет скидку 7% на весь заказ — отличный повод подарить грузинское вино или собрать праздничный стол.",
        "eyebrow": "Сезонное предложение",
        "sections": [
          {
            "heading": "Как работает скидка",
            "paragraphs": [
              "7% списывается автоматически при добавлении вина в корзину и ещё раз при оформлении заказа. Промокод не нужен."
            ]
          },
          {
            "heading": "Что подарить на праздники",
            "paragraphs": [
              "Для яркого подарка: Саперави или Мукузани (сухое красное). Для более мягкого вкуса: Киндзмараули или Хванчкара (полусладкое). Чтобы удивить: янтарное вино из квеври."
            ]
          },
          {
            "heading": "Доставка до праздников",
            "paragraphs": [
              "В Испании заказ подтверждается по email после оплаты. При сжатых сроках уточните доставку по WhatsApp или email. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Нужен ли промокод?",
            "answer": "Нет. 7% применяется автоматически в корзине и при оформлении заказа во время новогодней кампании."
          },
          {
            "question": "Скидка действует на весь каталог?",
            "answer": "Да, она применяется ко всей сумме заказа."
          }
        ]
      },
      "fr": {
        "title": "Offre de Noël et du Nouvel An : -7% sur le vin géorgien",
        "description": "Remise automatique de 7% sur toute commande de vin géorgien pendant Noël et le Nouvel An. Sans code — appliquée directement dans le panier.",
        "lead": "Pour Noël et le Nouvel An, Georgian Royal Wine applique automatiquement une remise de 7% sur toute la commande — idéal pour un cadeau ou pour préparer la table des fêtes.",
        "eyebrow": "Offre de saison",
        "sections": [
          {
            "heading": "Comment fonctionne la remise",
            "paragraphs": [
              "Les 7% sont déduits automatiquement dès l'ajout au panier, puis à nouveau au checkout. Aucun code n'est nécessaire."
            ]
          },
          {
            "heading": "Quoi offrir pour les fêtes",
            "paragraphs": [
              "Pour un cadeau marquant : Saperavi ou Mukuzani (rouge sec). Pour plus de douceur : Kindzmarauli ou Khvanchkara (demi-doux). Pour surprendre : un vin ambré élevé en qvevri."
            ]
          },
          {
            "heading": "Livraison avant les fêtes",
            "paragraphs": [
              "En Espagne, la commande est confirmée par e-mail après paiement. Pour un délai serré, contactez-nous par WhatsApp ou e-mail. Tél. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Ai-je besoin d'un code de réduction ?",
            "answer": "Non. Les 7% sont appliqués automatiquement dans le panier et au checkout pendant la campagne de Noël et du Nouvel An."
          },
          {
            "question": "La remise s'applique-t-elle à tout le catalogue ?",
            "answer": "Oui, elle s'applique au montant total de la commande."
          }
        ]
      },
      "uk": {
        "title": "Новорічна акція: -7% на грузинське вино",
        "description": "Автоматична знижка 7% на весь замовлений грузинський вино на Різдво та Новий рік. Без промокоду — застосовується прямо в кошику.",
        "lead": "На Різдво та Новий рік Georgian Royal Wine автоматично застосовує знижку 7% на все замовлення — чудовий привід подарувати грузинське вино або зібрати святковий стіл.",
        "eyebrow": "Сезонна пропозиція",
        "sections": [
          {
            "heading": "Як працює знижка",
            "paragraphs": [
              "7% списується автоматично під час додавання вина в кошик і ще раз під час оформлення замовлення. Промокод не потрібен."
            ]
          },
          {
            "heading": "Що подарувати на свята",
            "paragraphs": [
              "Для яскравого подарунка: Сапераві або Мукузані (сухе червоне). Для м'якшого смаку: Кіндзмараулі або Хванчкара (напівсолодке). Щоб здивувати: бурштинове вино з квеврі."
            ]
          },
          {
            "heading": "Доставка до свят",
            "paragraphs": [
              "В Іспанії замовлення підтверджується електронною поштою після оплати. За стислих термінів уточніть доставку через WhatsApp або email. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи потрібен промокод?",
            "answer": "Ні. 7% застосовується автоматично в кошику та під час оформлення замовлення під час новорічної кампанії."
          },
          {
            "question": "Знижка діє на весь каталог?",
            "answer": "Так, вона застосовується до всієї суми замовлення."
          }
        ]
      },
      "bg": {
        "title": "Коледна и новогодишна оферта: -7% на грузинско вино",
        "description": "Автоматична отстъпка от 7% за цялата поръчка грузинско вино по Коледа и Нова година. Без код — прилага се директно в количката.",
        "lead": "По Коледа и Нова година Georgian Royal Wine прилага автоматична отстъпка от 7% за цялата поръчка — идеално за подарък с вино или за подготовка на празничната маса.",
        "eyebrow": "Сезонна оферта",
        "sections": [
          {
            "heading": "Как работи отстъпката",
            "paragraphs": [
              "7% се приспада автоматично при добавяне на вино в количката и отново при плащане. Не е необходим код."
            ]
          },
          {
            "heading": "Какво да подарите тези празници",
            "paragraphs": [
              "За по-силен подарък: Саперави или Мукузани (сухо червено). За по-мек вкус: Киндзмараули или Хванчкара (полусладко). За изненада: кехлибарено вино от квеври."
            ]
          },
          {
            "heading": "Доставка преди празниците",
            "paragraphs": [
              "В Испания поръчката се потвърждава по имейл след плащане. При кратки срокове се свържете с нас по WhatsApp или имейл. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Трябва ли ми промокод?",
            "answer": "Не. 7% се прилага автоматично в количката и при плащане по време на коледно-новогодишната кампания."
          },
          {
            "question": "Отстъпката важи ли за целия каталог?",
            "answer": "Да, прилага се върху общата сума на поръчката."
          }
        ]
      }
    }
  },
  {
    "slug": "vino-para-regalar-reyes-magos",
    "locales": {
      "es": {
        "title": "Vino georgiano para regalar en Reyes Magos",
        "description": "Ideas de vino georgiano para el regalo de Reyes: tinto seco, semidulce o vino ámbar en qvevri. Envío desde Torrevieja a toda España.",
        "lead": "El 6 de enero también se regala vino. Un Saperavi, un Kindzmarauli o un vino elaborado en qvevri son regalos de Reyes diferentes, con una historia de 8.000 años detrás.",
        "eyebrow": "Guía de regalo",
        "sections": [
          {
            "heading": "Qué vino elegir para Reyes",
            "paragraphs": [
              "Para alguien que ya conoce el vino: Saperavi o Mukuzani (tinto seco, carácter intenso). Para un regalo más accesible: Kindzmarauli o Khvanchkara (semidulce). Para sorprender de verdad: un vino ámbar elaborado en qvevri, una tradición georgiana reconocida por la UNESCO."
            ]
          },
          {
            "heading": "Oferta de temporada todavía activa",
            "paragraphs": [
              "Durante la campaña de Navidad y Año Nuevo, el 7% de descuento se aplica automáticamente en el carrito, sin código — también sirve para el regalo de Reyes si llega antes de que termine la campaña."
            ]
          },
          {
            "heading": "Plazos de entrega para el 6 de enero",
            "paragraphs": [
              "Para asegurar la entrega antes de Reyes, contáctenos con antelación por WhatsApp o email. Tel. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "¿Se puede comprar vino para el regalo de Reyes?",
            "answer": "Sí, es un regalo habitual en España. Elija por estilo (seco, semidulce o qvevri) y confirme el plazo de entrega con antelación."
          },
          {
            "question": "¿El descuento de Navidad sigue activo en enero?",
            "answer": "Depende de la duración de la campaña vigente; consúltelo en el carrito o contáctenos para confirmarlo."
          }
        ]
      },
      "en": {
        "title": "Georgian wine for Three Kings' Day (Reyes Magos) gifts",
        "description": "Georgian wine gift ideas for Spain's Three Kings' Day on January 6: dry red, semi-sweet or amber qvevri wine, delivered from Torrevieja.",
        "lead": "In Spain, January 6th (Reyes Magos) is as big a gift-giving day as Christmas. A Saperavi, a Kindzmarauli, or a qvevri-aged amber wine makes a gift with an 8,000-year story behind it.",
        "eyebrow": "Gift guide",
        "sections": [
          {
            "heading": "What to choose for Reyes",
            "paragraphs": [
              "For a wine lover: Saperavi or Mukuzani (dry red, bold character). For an easier crowd-pleaser: Kindzmarauli or Khvanchkara (semi-sweet). To truly surprise someone: an amber qvevri wine, a Georgian tradition recognized by UNESCO."
            ]
          },
          {
            "heading": "The holiday offer still applies",
            "paragraphs": [
              "During the Christmas and New Year campaign, the automatic 7% discount applies in the cart with no code — it also covers a Reyes Magos gift if it arrives before the campaign ends."
            ]
          },
          {
            "heading": "Delivery timing for January 6",
            "paragraphs": [
              "To make sure it arrives before Reyes, contact us ahead of time by WhatsApp or email. Phone +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Is wine a common Reyes Magos gift?",
            "answer": "Yes, it's a common gift in Spain. Choose by style (dry, semi-sweet or qvevri) and confirm delivery timing in advance."
          },
          {
            "question": "Does the Christmas discount still apply in January?",
            "answer": "It depends on how long the current campaign runs — check the cart or contact us to confirm."
          }
        ]
      },
      "ru": {
        "title": "Грузинское вино в подарок на Reyes Magos (День волхвов)",
        "description": "Идеи подарков из грузинского вина на испанский праздник Reyes Magos 6 января: сухое красное, полусладкое или янтарное вино из квеври.",
        "lead": "В Испании 6 января (Reyes Magos) — праздник подарков не менее важный, чем Рождество. Саперави, Киндзмараули или янтарное вино из квеври — подарок с историей в 8000 лет.",
        "eyebrow": "Гид по подаркам",
        "sections": [
          {
            "heading": "Что выбрать на Reyes",
            "paragraphs": [
              "Для ценителя вина: Саперави или Мукузани (сухое красное). Для более universal подарка: Киндзмараули или Хванчкара (полусладкое). Чтобы удивить: янтарное вино из квеври — грузинская традиция, признанная ЮНЕСКО."
            ]
          },
          {
            "heading": "Новогодняя скидка всё ещё действует",
            "paragraphs": [
              "Во время рождественско-новогодней кампании скидка 7% применяется автоматически в корзине без промокода — подходит и для подарка на Reyes Magos, если заказ придёт до окончания акции."
            ]
          },
          {
            "heading": "Сроки доставки к 6 января",
            "paragraphs": [
              "Чтобы успеть к празднику, свяжитесь с нами заранее по WhatsApp или email. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Дарят ли вино на Reyes Magos?",
            "answer": "Да, это обычный подарок в Испании. Выберите стиль (сухое, полусладкое или квеври) и заранее уточните сроки доставки."
          },
          {
            "question": "Действует ли новогодняя скидка в январе?",
            "answer": "Зависит от длительности текущей акции — уточните в корзине или свяжитесь с нами."
          }
        ]
      },
      "fr": {
        "title": "Vin géorgien pour le cadeau des Rois Mages (Reyes Magos)",
        "description": "Idées de vin géorgien pour le 6 janvier en Espagne : rouge sec, demi-doux ou vin ambré en qvevri, livré depuis Torrevieja.",
        "lead": "En Espagne, le 6 janvier (Reyes Magos) est un jour de cadeaux aussi important que Noël. Un Saperavi, un Kindzmarauli ou un vin ambré élevé en qvevri sont des cadeaux avec 8 000 ans d'histoire.",
        "eyebrow": "Guide cadeau",
        "sections": [
          {
            "heading": "Que choisir pour les Rois Mages",
            "paragraphs": [
              "Pour un amateur de vin : Saperavi ou Mukuzani (rouge sec). Pour plaire à tous : Kindzmarauli ou Khvanchkara (demi-doux). Pour vraiment surprendre : un vin ambré en qvevri, tradition géorgienne reconnue par l'UNESCO."
            ]
          },
          {
            "heading": "L'offre de fêtes s'applique encore",
            "paragraphs": [
              "Pendant la campagne de Noël et du Nouvel An, la remise automatique de 7% s'applique dans le panier sans code — valable aussi pour un cadeau des Rois Mages si la commande arrive avant la fin de la campagne."
            ]
          },
          {
            "heading": "Délais pour le 6 janvier",
            "paragraphs": [
              "Pour une livraison garantie avant les Rois Mages, contactez-nous à l'avance par WhatsApp ou e-mail. Tél. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Offre-t-on du vin pour les Rois Mages ?",
            "answer": "Oui, c'est un cadeau courant en Espagne. Choisissez le style (sec, demi-doux ou qvevri) et confirmez le délai de livraison à l'avance."
          },
          {
            "question": "La remise de Noël s'applique-t-elle encore en janvier ?",
            "answer": "Cela dépend de la durée de la campagne en cours — vérifiez dans le panier ou contactez-nous."
          }
        ]
      },
      "uk": {
        "title": "Грузинське вино в подарунок на Reyes Magos (День волхвів)",
        "description": "Ідеї подарунків з грузинського вина на іспанське свято Reyes Magos 6 січня: сухе червоне, напівсолодке або бурштинове вино з квеврі.",
        "lead": "В Іспанії 6 січня (Reyes Magos) — свято подарунків не менш важливе, ніж Різдво. Сапераві, Кіндзмараулі або бурштинове вино з квеврі — подарунок з історією у 8000 років.",
        "eyebrow": "Гід подарунків",
        "sections": [
          {
            "heading": "Що обрати на Reyes",
            "paragraphs": [
              "Для поціновувача вина: Сапераві або Мукузані (сухе червоне). Для універсального подарунка: Кіндзмараулі або Хванчкара (напівсолодке). Щоб здивувати: бурштинове вино з квеврі — грузинська традиція, визнана ЮНЕСКО."
            ]
          },
          {
            "heading": "Новорічна знижка ще діє",
            "paragraphs": [
              "Під час різдвяно-новорічної кампанії знижка 7% застосовується автоматично в кошику без промокоду — підходить і для подарунка на Reyes Magos, якщо замовлення прийде до завершення акції."
            ]
          },
          {
            "heading": "Терміни доставки до 6 січня",
            "paragraphs": [
              "Щоб встигнути до свята, зв'яжіться з нами заздалегідь через WhatsApp або email. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Чи дарують вино на Reyes Magos?",
            "answer": "Так, це звичний подарунок в Іспанії. Оберіть стиль (сухе, напівсолодке або квеврі) і заздалегідь уточніть терміни доставки."
          },
          {
            "question": "Чи діє різдвяна знижка у січні?",
            "answer": "Залежить від тривалості поточної акції — уточніть у кошику або зв'яжіться з нами."
          }
        ]
      },
      "bg": {
        "title": "Грузинско вино за подарък за Бабинден/Богоявление (Reyes Magos)",
        "description": "Идеи за подарък с грузинско вино за испанския празник Reyes Magos на 6 януари: сухо червено, полусладко или кехлибарено вино от квеври.",
        "lead": "В Испания 6 януари (Reyes Magos) е ден за подаръци не по-малко важен от Коледа. Саперави, Киндзмараули или кехлибарено вино от квеври са подарък с 8000-годишна история.",
        "eyebrow": "Ръководство за подарък",
        "sections": [
          {
            "heading": "Какво да изберете за Reyes",
            "paragraphs": [
              "За ценител на виното: Саперави или Мукузани (сухо червено). За по-универсален подарък: Киндзмараули или Хванчкара (полусладко). За истинска изненада: кехлибарено вино от квеври — грузинска традиция, призната от ЮНЕСКО."
            ]
          },
          {
            "heading": "Празничната оферта все още важи",
            "paragraphs": [
              "По време на коледно-новогодишната кампания автоматичната отстъпка от 7% се прилага в количката без код — важи и за подарък за Reyes Magos, ако поръчката пристигне преди края на кампанията."
            ]
          },
          {
            "heading": "Срокове за доставка до 6 януари",
            "paragraphs": [
              "За да пристигне навреме за Reyes, свържете се с нас предварително по WhatsApp или имейл. Тел. +34 607 609 474 · sbs@sb-servicio.com."
            ]
          }
        ],
        "faqs": [
          {
            "question": "Подарява ли се вино за Reyes Magos?",
            "answer": "Да, това е обичаен подарък в Испания. Изберете стил (сухо, полусладко или квеври) и потвърдете срока за доставка предварително."
          },
          {
            "question": "Важи ли коледната отстъпка през януари?",
            "answer": "Зависи от продължителността на текущата кампания — проверете в количката или се свържете с нас."
          }
        ]
      }
    }
  }
];

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function getCityContent(slug: string, locale: Locale) {
  const city = getCity(slug);
  if (!city) return undefined;
  return city.locales[locale] ?? city.locales.es;
}

export function getGuideContent(slug: string, locale: Locale) {
  const guide = getGuide(slug);
  if (!guide) return undefined;
  return guide.locales[locale] ?? guide.locales.es;
}

export function getDeliveryFaqs(locale: Locale) {
  return deliveryFaqsByLocale[locale] ?? deliveryFaqsByLocale.es;
}
