/**
 * MariquinA Restauración - Lógica ligera en JavaScript puro
 * Incluye:
 * 1. Selector de idioma Español (ES) / Portugués (PT) / Inglés (EN).
 * 2. Filtro interactivo de la carta de platos.
 * 3. Tarjetas de reseñas destacadas en los tres idiomas.
 * 4. Estado de apertura en tiempo real según horario de España (Europe/Madrid).
 * 5. Botones de copiado rápido y menú móvil.
 */

let currentLang = localStorage.getItem("mariquina_lang") || "es";

const TRANSLATIONS = {
  es: {
    skip_to_content: "Saltar al contenido principal",
    brand_sub: "Restauración",
    nav_menu: "Carta",
    nav_group_menus: "Menús Grupos",
    nav_contact: "Contacto y Horario",
    nav_location: "Ubicación",
    nav_faq: "Preguntas Frecuentes",
    nav_reviews: "Reseñas",
    btn_book_table_short: "Reservar",
    hero_title_prefix: "El sabor de la tradición en",
    hero_desc:
      "Cocina tradicional con producto de primera calidad en Badajoz: ibéricos de bellota Maldonado, carnes seleccionadas, pescados frescos y arroces por encargo. Situado en la Avenida de Elvas, junto al Hospital Universitario y el campus de la UEx, con terraza exterior y fácil aparcamiento.",
    hero_cta_whatsapp: "Reservar mesa por WhatsApp",
    hero_cta_menu: "Ver Carta y Platos",
    hero_quick_addr: "Avda. De Elvas 6, Local 22 (Junto a UEx y Hospital) · 06006 Badajoz",
    hero_quick_hours: "Mar – Sáb: 11:30 a 0:00 · Dom y Lun cerrado",
    hero_floating_title: "Cocina de Raíz y Tradición",
    
    // Carta y Especialidades
    menu_eyebrow: "Nuestra Cocina",
    menu_title: "Carta y Especialidades",
    menu_subtitle:
      "Producto selecto, ibéricos de bellota Maldonado, pescados frescos, carnes a la plancha y arroces cocinados al momento en Badajoz.",
    filter_all: "Todos los Platos",
    filter_ibericos: "Ibéricos Maldonado",
    filter_carnes: "Carnes",
    filter_pescados: "Pescados y Mariscos",
    filter_entrantes: "Revueltos y Entrantes",
    filter_huerta: "De la Huerta",
    filter_arroces: "Arroces",
    cat_ibericos: "Ibéricos de Bellota",
    cat_carnes: "Carnes Seleccionadas",
    cat_pescados: "Pescados y Mariscos",
    cat_revueltos: "Revueltos y Entrantes",
    cat_huerta: "De la Huerta",
    cat_arroces: "Arroces al Momento",
    subcat_plancha: "A la Plancha y en Salsa",
    subcat_fritura: "Fritura Andaluza",
    tag_specialty: "Especialidad",
    tag_recommended: "Recomendado",
    tag_traditional: "Tradición",
    tag_fresh: "Producto Fresco",
    tag_popular: "Imprescindibles",
    tag_star: "Plato Estrella",
    tag_healthy: "Frescura",
    tag_preorder: "Por Encargo (Mín. 2 pers.)",
    tag_grill: "Brasa / Plancha",

    // Platos
    dish_jamon: "Jamón Ibérico de Bellota (Maldonado)",
    dish_lomo: "Lomo Ibérico de Bellota (Maldonado)",
    dish_surtido: "Surtido de Ibéricos de Bellota (Maldonado)",
    dish_queso: "Queso de Oveja Curado",
    dish_solomillo: "Solomillo ibérico a la plancha",
    dish_pluma: "Pluma ibérica a la plancha",
    dish_entrecot: "Entrecot de ternera a la plancha",
    dish_cachopo: "Cachopo de ternera",
    dish_carrilleras: "Carrilleras ibéricas en salsa",
    dish_torreznos: "Torreznos de Soria",
    dish_pollo: "Filete de pollo (plancha o empanado)",
    dish_bacalao_arriero: "Bacalao al arriero",
    dish_atun: "Atún a la plancha",
    dish_lubina: "Lubina a la plancha",
    dish_sepia: "Sepia y Calamaritos a la plancha",
    dish_gambones: "Gambones a la plancha / al ajillo",
    dish_almejas: "Almejas marineras",
    dish_pulpo: "Pulpo a la gallega",
    dish_fritura: "Fritura variada de pescado",
    dish_calamares_fritos: "Calamares, Puntillitas y Boquerones fritos",
    dish_bacalao_dorado: "Bacalao Dorado",
    dish_revuelto_trigueros: "Revuelto de trigueros con jamón ibérico y gambas",
    dish_revuelto_espinacas: "Revuelto de espinacas con almejas y gambas al queso",
    dish_bolsitas: "Bolsitas crujientes con queso y gambas",
    dish_croquetas: "Surtido de croquetas caseras",
    dish_champinones: "Champiñones naturales a la plancha con queso cremoso y jamón",
    dish_tartar: "Tartar de atún",
    dish_gambas_blancas: "Gambas blancas cocidas",
    dish_cuchara: "Gazpacho, Salmorejo con jamón o Sopa casera",
    dish_ensalada_pimientos: "Ensalada de pimientos asados con bacalao",
    dish_ensalada_cogollos: "Cogollos a la plancha con queso azul y cebolla crujiente",
    dish_ensalada_mixta: "Ensalada Mixta tradicional",
    dish_arroz_marisco: "Arroz de marisco caldoso / meloso",
    dish_arroz_negro: "Arroz negro con sepia y alioli",
    dish_paella_marisco: "Paella tradicional de marisco",
    rice_note: "Cocinado al momento. Aconsejamos reservar tu arroz con antelación vía WhatsApp o teléfono.",
    btn_order_rice: "Encargar arroz por WhatsApp",

    // Menú Diario
    menu_daily_tag: "Martes a Viernes (Mediodía)",
    menu_daily_title: "Menú Diario Casero · 15€",
    menu_daily_desc:
      "De martes a viernes a mediodía (excepto festivos) disponemos de nuestro menú del día por 15€ con variedad de primeros y segundos platos tradicionales, pan, bebida y postre. Cocina de mercado recién hecha.",
    btn_ask_menu: "Consultar menú de hoy",

    // Menús para Grupos y Empresas
    group_menus_eyebrow: "Celebraciones y Empresas",
    group_menus_title: "Menús para Grupos y Comidas de Empresa",
    group_menus_subtitle:
      "Propuestas gastronómicas pensadas para compartir en celebraciones, comidas de empresa y reuniones familiares en Badajoz. Con entrantes al centro, principal a elegir, postres caseros y bodega con bebidas incluida.",
    group_m1_badge: "Selección Bellota Maldonado",
    group_m1_name: "Menú Empresa 45€",
    group_m2_badge: "Selección Especial Gourmet",
    group_m2_name: "Menú Empresa 50€",
    group_price_45: "45€",
    group_price_50: "50€",
    group_price_detail: "/ comensal (IVA incluido)",
    group_coffee_not_included: "Café no incluido",
    group_starters_title: "Entrantes al centro (a compartir)",
    group_main_title: "Plato principal (a elegir)",
    group_or: "ó bien",
    group_dessert_title: "Postre de la casa (al centro)",
    group_dessert_item: "Surtido de postres caseros MariquinA",
    group_drinks_title: "Bebidas incluidas durante el servicio:",
    group_drinks_desc:
      "Agua mineral, cerveza, refrescos, vino blanco (Verdejo), vino tinto (Viña Puebla) y copa de cava.",
    group_booking_notice: "Grupos a convenir · Reserva previa requerida",
    group_btn_book_45: "Reservar Menú 45€ por WhatsApp",
    group_btn_book_50: "Reservar Menú 50€ por WhatsApp",
    group_m1_dish1: "Surtido de ibéricos de bellota (Maldonado)",
    group_m1_dish2: "Langostinos cocidos",
    group_m1_dish3: "Bacalao dorado",
    group_m1_main1: "Solomillo ibérico a la plancha",
    group_m1_main2: "Merluza de pincho a la sevillana",
    group_m2_dish1: "Langostinos cocidos",
    group_m2_dish2: "Tartar de atún",
    group_m2_dish3: "Bolsitas rellenas crujientes",
    group_m2_main1: "Pluma ibérica a la plancha",
    group_m2_main2: "Bacalao al arriero",
    group_custom_title: "¿Sois un grupo especial o necesitáis adaptar el menú?",
    group_custom_desc:
      "Nuestros menús están pensados para grupos y empresas con número de comensales a convenir. Además, podemos adaptar platos para comensales con intolerancias, alergias o dietas específicas avisando al formalizar la reserva. ¡Consúltanos sin compromiso!",
    btn_inquire_groups: "Consultar reservas de grupo",
    btn_call_groups: "Llamar al 924 27 60 84",

    // Contacto y Horario
    contact_eyebrow: "Atención Cercana",
    contact_title: "Contacto y Horario",
    contact_subtitle:
      "Llámanos por teléfono o escríbenos directamente por WhatsApp para cualquier consulta o reserva.",
    whatsapp_label: "WhatsApp Directo",
    whatsapp_note: "Respuesta rápida por mensaje de WhatsApp.",
    whatsapp_btn: "Abrir chat en WhatsApp",
    phone_label: "Teléfono del Restaurante",
    phone_note: "Atención telefónica durante nuestro horario de apertura.",
    phone_btn: "Llamar ahora",
    copy_phone_btn: "Copiar teléfono",
    vcard_title: "Ficha de Contacto Digital (vCard)",
    vcard_desc: "Guarda nuestros teléfonos, ubicación y enlaces directamente en tu agenda con un toque.",
    btn_save_contact: "Guardar en Contactos",
    schedule_label: "Horario Semanal",
    schedule_title: "Nuestras Horas de Apertura",
    day_tue: "Martes",
    day_wed: "Miércoles",
    day_thu: "Jueves",
    day_fri: "Viernes",
    day_sat: "Sábado",
    day_sun: "Domingo",
    day_mon: "Lunes",
    sunday_hours: "Cerrado por descanso",
    monday_hours: "Cerrado por descanso",
    schedule_footer:
      "De martes a sábado horario continuo de 11:30 a 0:00. Domingo y lunes cerrado.",
    schedule_holiday_prefix:
      "El horario puede variar en días festivos. Comprueba el horario actualizado en nuestro",
    schedule_holiday_link: "perfil de Google",
    
    // Ubicación
    loc_eyebrow: "Dónde Estamos",
    loc_title: "Nuestra Ubicación en Badajoz",
    loc_subtitle:
      "Te esperamos en la Avenida de Elvas 6, Local 22 (Badajoz), en una zona amplia con fácil aparcamiento, a pocos minutos de la Universidad de Extremadura (UEx) y el Hospital Universitario.",
    loc_label: "Dirección Postal",
    loc_landmark: "(Junto a la Universidad y Hospital Universitario)",
    loc_country: "España",
    loc_directions_btn: "Cómo llegar en Google Maps",
    loc_gps_btn: "Iniciar navegación GPS",
    loc_copy_btn: "Copiar dirección",
    loc_review_invite_title: "¿Has comido con nosotros?",
    loc_review_invite_desc: "Tu valoración en Google nos ayuda muchísimo a seguir mejorando y a que más clientes nos conozcan.",
    loc_review_btn: "Dejar reseña en Google",

    // FAQ
    faq_eyebrow: "Resolvemos tus dudas",
    faq_title: "Preguntas Frecuentes",
    faq_subtitle: "Información práctica sobre reservas, terraza, aparcamiento y nuestra cocina en Badajoz.",
    faq_q1: "¿Es necesario reservar mesa en Restaurante MariquinA?",
    faq_a1: "Es muy recomendable reservar con antelación, especialmente para comidas y cenas en fin de semana, grupos o si deseas degustar nuestros arroces por encargo. Puedes reservar en segundos por WhatsApp (+34 667 60 73 06) o por teléfono (+34 924 27 60 84).",
    faq_q2: "¿Dispone el restaurante de terraza exterior en la Avenida de Elvas?",
    faq_a2: "Sí, contamos con una amplia terraza exterior acondicionada, ideal para disfrutar del clima de Badajoz tanto para el aperitivo y almuerzo como para cenas al aire libre.",
    faq_q3: "¿Cómo funciona el servicio de arroces y paellas por encargo?",
    faq_a3: "Elaboramos arroz de marisco (caldoso o meloso), arroz negro con sepia y paella de marisco con producto fresco y cocinado al momento. Se preparan exclusivamente por encargo para un mínimo de 2 personas con reserva previa.",
    faq_q4: "¿Tenéis menú del día entre semana?",
    faq_a4: "Sí, de martes a viernes a mediodía (no festivos) ofrecemos nuestro menú diario casero por 15€ con primeros y segundos a elegir, pan, bebida y postre, elaborado con producto de mercado.",
    faq_q5: "¿Es fácil aparcar cerca de MariquinA en Badajoz?",
    faq_a5: "Sí, la zona de la Avenida de Elvas 6 cuenta con amplias avenidas y zonas de aparcamiento público cómodo y gratuito en las inmediaciones del restaurante.",
    faq_q6: "¿Dónde está ubicado exactamente el restaurante?",
    faq_a6: "Estamos en la Avenida De Elvas 6, Local 22 (06006 Badajoz). Una ubicación privilegiada a pocos minutos del Hospital Universitario de Badajoz y el campus de la Universidad de Extremadura (UEx).",
    faq_q7: "¿Dispone MariquinA de menús especiales para comidas de empresa o grupos?",
    faq_a7:
      "Sí, disponemos de dos menús especiales para grupos y empresas en Badajoz (45€ y 50€ por comensal, IVA incluido). Incluyen entrantes al centro para compartir (como ibéricos Maldonado, langostinos cocidos o tartar de atún), plato principal a elegir entre carnes ibéricas y pescados, postres caseros y bodega con bebidas incluidas (vino Verdejo, Viña Puebla, cerveza, refrescos y cava). El café no está incluido y el tamaño del grupo es a convenir con reserva previa.",
    faq_q8: "¿Cuál es el horario de apertura y qué ocurre en días festivos?",
    faq_a8:
      "Nuestro horario habitual es de martes a sábado de 11:30 a 0:00 (domingos y lunes cerrado por descanso). El horario puede variar en días festivos, por lo que recomendamos comprobar siempre el horario actualizado en nuestro perfil oficial de Google o consultarnos por WhatsApp.",

    // Reseñas & Footer
    rev_eyebrow: "Opiniones de Clientes",
    rev_title_prefix: "Lo que dicen de",
    rev_caption: "26 reseñas en Google Maps",
    rev_google_btn: "Ver en Google",
    rev_leave_btn: "Escribir reseña",
    footer_tagline: "Restaurante de comida tradicional en Badajoz.",
    footer_addr_label: "Dirección:",
    footer_phone_label: "Teléfono:",
    copied_prefix: "Copiado",
    today_suffix: ' " (Hoy)"',
    status_open_week: "Abierto ahora · Hoy de 11:30 a 0:00",
    status_closed_week: "Cerrado ahora · Abrimos de 11:30 a 0:00",
    status_closed_sun: "Hoy domingo cerrado · Abrimos martes de 11:30 a 0:00",
    status_closed_mon: "Hoy lunes cerrado · Abrimos martes de 11:30 a 0:00",
    mobile_bar_call: "Llamar",
    mobile_bar_whatsapp: "WhatsApp",
    mobile_bar_maps: "Cómo llegar"
  },
  pt: {
    skip_to_content: "Saltar para o conteúdo principal",
    brand_sub: "Restauração",
    nav_menu: "Ementa",
    nav_group_menus: "Menus de Grupo",
    nav_contact: "Contacto e Horário",
    nav_location: "Localização",
    nav_faq: "Perguntas Frequentes",
    nav_reviews: "Avaliações",
    btn_book_table_short: "Reservar",
    hero_title_prefix: "O sabor da tradição no",
    hero_desc:
      "Cozinha tradicional com produtos de primeira qualidade em Badajoz: enchidos e presunto ibérico de bolota Maldonado, carnes selecionadas, peixes frescos e arrozes por encomenda. Situado na Avenida de Elvas, junto ao Hospital Universitário e ao campus da UEx, com esplanada e estacionamento fácil.",
    hero_cta_whatsapp: "Reservar mesa por WhatsApp",
    hero_cta_menu: "Ver Ementa e Pratos",
    hero_quick_addr: "Avda. De Elvas 6, Local 22 (Junto à UEx e Hospital) · 06006 Badajoz",
    hero_quick_hours: "Ter – Sáb: 11:30 às 0:00 · Dom e Seg encerrado",
    hero_floating_title: "Cozinha de Raiz e Tradição",

    // Ementa e Especialidades
    menu_eyebrow: "A Nossa Cozinha",
    menu_title: "Ementa e Especialidades",
    menu_subtitle:
      "Produtos selecionados, ibéricos de bolota Maldonado, peixes frescos, carnes grelhadas e arrozes preparados no momento em Badajoz.",
    filter_all: "Todos os Pratos",
    filter_ibericos: "Ibéricos Maldonado",
    filter_carnes: "Carnes",
    filter_pescados: "Peixes e Mariscos",
    filter_entrantes: "Ovos Mexidos e Entradas",
    filter_huerta: "Da Horta",
    filter_arroces: "Arrozes",
    cat_ibericos: "Ibéricos de Bolota",
    cat_carnes: "Carnes Selecionadas",
    cat_pescados: "Peixes e Mariscos",
    cat_revueltos: "Ovos Mexidos e Entradas",
    cat_huerta: "Da Horta",
    cat_arroces: "Arrozes no Momento",
    subcat_plancha: "Na Chapa e em Molho",
    subcat_fritura: "Fritura à Andaluza",
    tag_specialty: "Especialidade",
    tag_recommended: "Recomendado",
    tag_traditional: "Tradição",
    tag_fresh: "Produto Fresco",
    tag_popular: "Imprescindíveis",
    tag_star: "Prato Estrela",
    tag_healthy: "Frescura",
    tag_preorder: "Por Encomenda (Mín. 2 pess.)",
    tag_grill: "Grelha / Chapa",

    // Pratos
    dish_jamon: "Presunto Ibérico de Bolota (Maldonado)",
    dish_lomo: "Lombo Ibérico de Bolota (Maldonado)",
    dish_surtido: "Tábua de Enchidos Ibéricos de Bolota (Maldonado)",
    dish_queso: "Queijo de Ovelha Curado",
    dish_solomillo: "Lombinho de porco ibérico na chapa",
    dish_pluma: "Pluma de porco ibérico na chapa",
    dish_entrecot: "Entrecôte de vitela na chapa",
    dish_cachopo: "Cachopo de vitela",
    dish_carrilleras: "Bochechas de porco ibérico em molho",
    dish_torreznos: "Torresmos crocantes de Soria",
    dish_pollo: "Bife de frango (grelhado ou panado)",
    dish_bacalao_arriero: "Bacalhau à arriero (alho e pimentão)",
    dish_atun: "Atum na chapa",
    dish_lubina: "Robalo na chapa",
    dish_sepia: "Choco e lulinhas na chapa",
    dish_gambones: "Gamba tigre na chapa / à guilho",
    dish_almejas: "Amêijoas à marinheira",
    dish_pulpo: "Polvo à galega",
    dish_fritura: "Fritura variada de peixe",
    dish_calamares_fritos: "Lulas, lulinhas e biqueirões fritos",
    dish_bacalao_dorado: "Bacalhau Dourado",
    dish_revuelto_trigueros: "Ovos mexidos com espargos verdes, presunto ibérico e gambas",
    dish_revuelto_espinacas: "Ovos mexidos com espinafres, amêijoas e gambas com queijo",
    dish_bolsitas: "Trouxinhas estaladiças de queijo e gambas",
    dish_croquetas: "Sortido de croquetes caseiros",
    dish_champinones: "Cogumelos naturais na chapa com queijo cremoso e presunto",
    dish_tartar: "Tártaro de atum",
    dish_gambas_blancas: "Gambas brancas cozidas",
    dish_cuchara: "Gaspacho, Salmorejo com presunto ou Sopa caseira",
    dish_ensalada_pimientos: "Salada de pimentos assados com bacalhau",
    dish_ensalada_cogollos: "Alface baby na chapa com queijo azul e cebola crocante",
    dish_ensalada_mixta: "Salada mista tradicional",
    dish_arroz_marisco: "Arroz de marisco caldoso / malandrinho",
    dish_arroz_negro: "Arroz negro com choco e alioli",
    dish_paella_marisco: "Paella tradicional de marisco",
    rice_note: "Cozinhado no momento. Recomendamos reservar o seu arroz com antecedência por WhatsApp ou telefone.",
    btn_order_rice: "Encomendar arroz por WhatsApp",

    // Menu Diário
    menu_daily_tag: "Terça a Sexta (Almoço)",
    menu_daily_title: "Menu Diário Caseiro · 15€",
    menu_daily_desc:
      "De terça a sexta-feira ao almoço (exceto feriados) dispomos do nosso menu do dia por 15€ com variedade de primeiros e segundos pratos tradicionais, pão, bebida e sobremesa. Cozinha de mercado feita na hora.",
    btn_ask_menu: "Consultar menu de hoje",

    // Menus para Grupos e Empresas
    group_menus_eyebrow: "Celebrações e Empresas",
    group_menus_title: "Menus para Grupos e Almoços/Jantares de Empresa",
    group_menus_subtitle:
      "Propostas gastronómicas pensadas para partilhar em celebrações, jantares de empresa e reuniões de família em Badajoz. Com entradas ao centro, prato principal à escolha, sobremesas caseiras e bebidas incluídas.",
    group_m1_badge: "Seleção Bolota Maldonado",
    group_m1_name: "Menu Empresa 45€",
    group_m2_badge: "Seleção Especial Gourmet",
    group_m2_name: "Menu Empresa 50€",
    group_price_45: "45€",
    group_price_50: "50€",
    group_price_detail: "/ pessoa (IVA incluído)",
    group_coffee_not_included: "Café não incluído",
    group_starters_title: "Entradas ao centro (para partilhar)",
    group_main_title: "Prato principal (à escolha)",
    group_or: "ou",
    group_dessert_title: "Sobremesa da casa (ao centro)",
    group_dessert_item: "Sortido de sobremesas caseiras MariquinA",
    group_drinks_title: "Bebidas incluídas durante o serviço:",
    group_drinks_desc:
      "Água mineral, cerveja, refrigerantes, vinho branco (Verdejo), vinho tinto (Viña Puebla) e taça de cava.",
    group_booking_notice: "Grupos a combinar · Reserva prévia necessária",
    group_btn_book_45: "Reservar Menu 45€ por WhatsApp",
    group_btn_book_50: "Reservar Menu 50€ por WhatsApp",
    group_m1_dish1: "Tábua de ibéricos de bolota (Maldonado)",
    group_m1_dish2: "Camarão cozido",
    group_m1_dish3: "Bacalhau dourado",
    group_m1_main1: "Lombinho de porco ibérico na chapa",
    group_m1_main2: "Pescada de anzol à sevilhana",
    group_m2_dish1: "Camarão cozido",
    group_m2_dish2: "Tártaro de atum",
    group_m2_dish3: "Trouxinhas recheadas estaladiças",
    group_m2_main1: "Pluma de porco ibérico na chapa",
    group_m2_main2: "Bacalhau à arriero",
    group_custom_title: "É um grupo especial ou precisa de adaptar a ementa?",
    group_custom_desc:
      "Os nossos menus são pensados para grupos e empresas com número de pessoas a combinar. Além disso, adaptamos pratos para convidados com intolerâncias, alergias ou dietas específicas mediante aviso prévio na reserva. Fale connosco sem compromisso!",
    btn_inquire_groups: "Consultar reservas de grupo",
    btn_call_groups: "Ligar para +34 924 27 60 84",

    // Contacto e Horário
    contact_eyebrow: "Atendimento Próximo",
    contact_title: "Contacto e Horário",
    contact_subtitle:
      "Ligue-nos ou envie mensagem direta por WhatsApp para qualquer dúvida ou reserva.",
    whatsapp_label: "WhatsApp Direto",
    whatsapp_note: "Resposta rápida por mensagem de WhatsApp.",
    whatsapp_btn: "Abrir chat no WhatsApp",
    phone_label: "Telefone do Restaurante",
    phone_note: "Atendimento telefónico durante o nosso horário de funcionamento.",
    phone_btn: "Ligar agora",
    copy_phone_btn: "Copiar telefone",
    vcard_title: "Cartão de Contacto Digital (vCard)",
    vcard_desc: "Guarde os nossos telefones, localização e ligações diretamente nos seus contactos com um toque.",
    btn_save_contact: "Guardar nos Contactos",
    schedule_label: "Horário Semanal",
    schedule_title: "O Nosso Horário de Funcionamento",
    day_tue: "Terça-feira",
    day_wed: "Quarta-feira",
    day_thu: "Quinta-feira",
    day_fri: "Sexta-feira",
    day_sat: "Sábado",
    day_sun: "Domingo",
    day_mon: "Segunda-feira",
    sunday_hours: "Encerrado para descanso",
    monday_hours: "Encerrado para descanso",
    schedule_footer:
      "De terça a sábado em horário contínuo das 11:30 às 0:00 (hora de Espanha). Encerrado ao domingo e segunda.",
    schedule_holiday_prefix:
      "O horário pode variar em dias feriados. Confirme sempre o horário atualizado no nosso",
    schedule_holiday_link: "perfil do Google",

    // Localização
    loc_eyebrow: "Onde Estamos",
    loc_title: "A Nossa Localização em Badajoz",
    loc_subtitle:
      "Esperamos por si na Avenida de Elvas 6, Local 22 (Badajoz), a poucos minutos da fronteira de Elvas, numa zona ampla com estacionamento gratuito fácil junto à UEx e ao Hospital Universitário.",
    loc_label: "Morada Postal",
    loc_landmark: "(Junto à Universidade e ao Hospital Universitário)",
    loc_country: "Espanha",
    loc_directions_btn: "Como chegar no Google Maps",
    loc_gps_btn: "Iniciar navegação GPS",
    loc_copy_btn: "Copiar morada",
    loc_review_invite_title: "Já esteve connosco?",
    loc_review_invite_desc: "A sua avaliação no Google ajuda-nos imenso a continuar a melhorar e a dar a conhecer o MariquinA.",
    loc_review_btn: "Deixar avaliação no Google",

    // FAQ
    faq_eyebrow: "Esclarecemos as suas dúvidas",
    faq_title: "Perguntas Frequentes",
    faq_subtitle: "Informações úteis sobre reservas, esplanada, estacionamento e a nossa cozinha em Badajoz.",
    faq_q1: "É necessário reservar mesa no Restaurante MariquinA?",
    faq_a1: "É aconselhável reservar com antecedência, especialmente aos fins de semana, para grupos ou para os nossos arrozes por encomenda. Pode reservar rapidamente por WhatsApp (+34 667 60 73 06) ou telefone (+34 924 27 60 84).",
    faq_q2: "O restaurante dispõe de esplanada na Avenida de Elvas?",
    faq_a2: "Sim, contamos com uma ampla esplanada exterior acondicionada, ideal para desfrutar do clima de Badajoz tanto ao almoço como ao jantar.",
    faq_q3: "Como funciona o serviço de arrozes e paellas por encomenda?",
    faq_a3: "Preparamos arroz de marisco (caldoso ou malandrinho), arroz negro com choco e paella de marisco com produto fresco e feitos no momento. São preparados apenas por encomenda para um mínimo de 2 pessoas.",
    faq_q4: "Têm menu do dia durante a semana?",
    faq_a4: "Sim, de terça a sexta-feira ao almoço (exceto feriados) servimos o nosso menu diário caseiro por 15€ com primeiros e segundos pratos à escolha, pão, bebida e sobremesa.",
    faq_q5: "É fácil estacionar perto do MariquinA em Badajoz?",
    faq_a5: "Sim, a zona da Avenida de Elvas 6 conta com amplas avenidas e estacionamento público gratuito muito cómodo nas imediações do restaurante.",
    faq_q6: "Onde fica exatamente o restaurante?",
    faq_a6: "Estamos na Avenida De Elvas 6, Local 22 (06006 Badajoz), a poucos minutos do Hospital Universitário de Badajoz, do campus da Universidade da Extremadura (UEx) e da saída para Elvas.",
    faq_q7: "O MariquinA dispõe de menus especiais para grupos ou empresas?",
    faq_a7:
      "Sim, dispomos de dois menus especiais para grupos e empresas em Badajoz (45€ e 50€ por pessoa, IVA incluído). Incluem entradas ao centro para partilhar (como ibéricos Maldonado, camarão cozido ou tártaro de atum), prato principal à escolha, sobremesas caseiras e bebidas incluídas (vinho branco Verdejo, tinto Viña Puebla, cerveja, refrigerantes e cava). Café não incluído; tamanho do grupo a combinar com reserva prévia.",
    faq_q8: "Qual é o horário de funcionamento e o que acontece nos feriados?",
    faq_a8:
      "O nosso horário habitual é de terça a sábado das 11:30 às 0:00 (hora espanhola), encerrando ao domingo e segunda. O horário pode variar em dias feriados, pelo que recomendamos confirmar sempre no nosso perfil oficial do Google ou por WhatsApp.",

    // Avaliações e Rodapé
    rev_eyebrow: "Opiniões de Clientes",
    rev_title_prefix: "O que dizem do",
    rev_caption: "26 avaliações no Google Maps",
    rev_google_btn: "Ver no Google",
    rev_leave_btn: "Escrever avaliação",
    footer_tagline: "Restaurante de cozinha tradicional em Badajoz.",
    footer_addr_label: "Morada:",
    footer_phone_label: "Telefone:",
    copied_prefix: "Copiado",
    today_suffix: ' " (Hoje)"',
    status_open_week: "Aberto agora · Hoje das 11:30 às 0:00 (ES)",
    status_closed_week: "Encerrado agora · Abrimos das 11:30 às 0:00 (ES)",
    status_closed_sun: "Encerrado ao domingo · Abrimos terça das 11:30 às 0:00 (ES)",
    status_closed_mon: "Encerrado à segunda · Abrimos terça das 11:30 às 0:00 (ES)",
    mobile_bar_call: "Ligar",
    mobile_bar_whatsapp: "WhatsApp",
    mobile_bar_maps: "Como chegar"
  },
  en: {
    skip_to_content: "Skip to main content",
    brand_sub: "Restaurant",
    nav_menu: "Menu",
    nav_group_menus: "Group Menus",
    nav_contact: "Contact & Hours",
    nav_location: "Location",
    nav_faq: "FAQ",
    nav_reviews: "Reviews",
    btn_book_table_short: "Book Table",
    hero_title_prefix: "The taste of tradition at",
    hero_desc:
      "Traditional Spanish cuisine crafted with the finest ingredients in Badajoz: Maldonado acorn-fed Iberian ham, premium meats, fresh seafood and pre-ordered paellas. Located on Avenida de Elvas, next to the University Hospital and the UEx campus, with outdoor terrace and easy parking.",
    hero_cta_whatsapp: "Book Table via WhatsApp",
    hero_cta_menu: "View Menu & Dishes",
    hero_quick_addr: "Avda. De Elvas 6, Local 22 (Next to UEx & Hospital) · 06006 Badajoz",
    hero_quick_hours: "Tue – Sat: 11:30 to 0:00 · Sun & Mon closed",
    hero_floating_title: "Traditional Local Cuisine",

    // Menu & Specialties
    menu_eyebrow: "Our Kitchen",
    menu_title: "Menu & Specialties",
    menu_subtitle:
      "Finest ingredients, Maldonado 100% acorn-fed Iberian ham, fresh seafood, grilled meats and freshly made paellas & rice in Badajoz.",
    filter_all: "All Dishes",
    filter_ibericos: "Maldonado Iberians",
    filter_carnes: "Meats",
    filter_pescados: "Fish & Seafood",
    filter_entrantes: "Scrambled Eggs & Starters",
    filter_huerta: "Garden Salads",
    filter_arroces: "Rice & Paellas",
    cat_ibericos: "Acorn-fed Iberian Cured Meats",
    cat_carnes: "Selected Meats",
    cat_pescados: "Fish & Seafood",
    cat_revueltos: "Scrambled Eggs & Starters",
    cat_huerta: "From the Garden",
    cat_arroces: "Freshly Made Rice & Paella",
    subcat_plancha: "Grilled & in Sauce",
    subcat_fritura: "Crispy Fried Seafood",
    tag_specialty: "Specialty",
    tag_recommended: "Chef's Choice",
    tag_traditional: "Traditional",
    tag_fresh: "Fresh Daily",
    tag_popular: "Favorites",
    tag_star: "Signature Dish",
    tag_healthy: "Fresh",
    tag_preorder: "Pre-order (Min. 2 pers.)",
    tag_grill: "Grilled",

    // Dishes
    dish_jamon: "Maldonado 100% Acorn-fed Iberian Ham",
    dish_lomo: "Maldonado Acorn-fed Cured Iberian Pork Loin",
    dish_surtido: "Maldonado Acorn-fed Iberian Charcuterie Board",
    dish_queso: "Aged Cured Sheep's Milk Cheese",
    dish_solomillo: "Grilled Iberian Pork Tenderloin",
    dish_pluma: "Grilled Iberian Pork 'Pluma' Cut",
    dish_entrecot: "Grilled Veal Ribeye Steak",
    dish_cachopo: "Traditional Veal 'Cachopo' (Ham & Cheese)",
    dish_carrilleras: "Braised Iberian Pork Cheeks in Red Wine Sauce",
    dish_torreznos: "Crispy Soria Pork Belly Cracklings",
    dish_pollo: "Chicken Fillet (Grilled or Breaded)",
    dish_bacalao_arriero: "Traditional Cod 'al Arriero' (Garlic & Paprika)",
    dish_atun: "Grilled Tuna Steak",
    dish_lubina: "Grilled Sea Bass Fillet",
    dish_sepia: "Grilled Cuttlefish & Baby Squid",
    dish_gambones: "Grilled or Sizzling Garlic King Prawns",
    dish_almejas: "Clams in Traditional 'Marinera' Sauce",
    dish_pulpo: "Galician-style Octopus (Olive Oil & Paprika)",
    dish_fritura: "Mixed Fried Seafood Platter",
    dish_calamares_fritos: "Crispy Fried Squid, Baby Squid & Fresh Anchovies",
    dish_bacalao_dorado: "Golden Cod 'Bacalhau à Brás' (Cod, Eggs & Potatoes)",
    dish_revuelto_trigueros: "Wild Asparagus Scramble with Iberian Ham & Prawns",
    dish_revuelto_espinacas: "Spinach Scramble with Clams, Prawns & Melted Cheese",
    dish_bolsitas: "Crispy Pastry Parcels with Cheese & Prawns",
    dish_croquetas: "Assorted Artisan Homemade Croquettes",
    dish_champinones: "Grilled Fresh Mushrooms with Creamy Cheese & Iberian Ham",
    dish_tartar: "Fresh Red Tuna Tartare",
    dish_gambas_blancas: "Boiled White Huelva Prawns",
    dish_cuchara: "Gazpacho, Salmorejo with Iberian Ham or Homemade Soup",
    dish_ensalada_pimientos: "Roasted Red Pepper Salad with Cod Flakes",
    dish_ensalada_cogollos: "Grilled Baby Gem Lettuce with Blue Cheese & Crispy Onion",
    dish_ensalada_mixta: "Traditional Garden Mixed Salad",
    dish_arroz_marisco: "Seafood Soupy Rice (Pre-order, min. 2 pers)",
    dish_arroz_negro: "Black Rice with Cuttlefish & Alioli (Pre-order, min. 2 pers)",
    dish_paella_marisco: "Traditional Seafood Paella (Pre-order, min. 2 pers)",
    rice_note: "Cooked fresh to order. We recommend pre-ordering your rice dish in advance via WhatsApp or phone.",
    btn_order_rice: "Pre-order Rice via WhatsApp",

    // Daily Menu
    menu_daily_tag: "Tuesday to Friday (Lunch)",
    menu_daily_title: "Daily Homemade Lunch Menu · 15€",
    menu_daily_desc:
      "From Tuesday to Friday at lunchtime (excluding public holidays) we offer our daily set menu for 15€ featuring traditional starters and main courses, bread, drink and dessert. Fresh market cuisine.",
    btn_ask_menu: "Check today's menu on WhatsApp",

    // Group & Corporate Menus
    group_menus_eyebrow: "Celebrations & Corporate",
    group_menus_title: "Group & Corporate Menus",
    group_menus_subtitle:
      "Specially crafted for company dinners, gatherings and family celebrations in Badajoz. Shared starters, individual choice of main course, homemade desserts and drinks included.",
    group_m1_badge: "Maldonado Bellota Selection",
    group_m1_name: "Group Menu 45€",
    group_m2_badge: "Gourmet Selection",
    group_m2_name: "Group Menu 50€",
    group_price_45: "45€",
    group_price_50: "50€",
    group_price_detail: "/ guest (VAT included)",
    group_coffee_not_included: "Coffee not included",
    group_starters_title: "Starters to share (center of table)",
    group_main_title: "Main course (choice of)",
    group_or: "or",
    group_dessert_title: "House dessert (center of table)",
    group_dessert_item: "MariquinA homemade dessert platter",
    group_drinks_title: "Drinks included during service:",
    group_drinks_desc:
      "Mineral water, beer, soft drinks, white wine (Verdejo), red wine (Viña Puebla) and Spanish cava.",
    group_booking_notice: "Group size on request · Advance booking required",
    group_btn_book_45: "Book 45€ Menu on WhatsApp",
    group_btn_book_50: "Book 50€ Menu on WhatsApp",
    group_m1_dish1: "Maldonado 100% acorn-fed Iberian cured board",
    group_m1_dish2: "Boiled white king prawns",
    group_m1_dish3: "Bacalao Dorado (scrambled cod & crispy straw potatoes)",
    group_m1_main1: "Grilled Iberian pork tenderloin",
    group_m1_main2: "Sevilla-style hook-and-line hake",
    group_m2_dish1: "Boiled white king prawns",
    group_m2_dish2: "Fresh tuna tartare",
    group_m2_dish3: "Crispy stuffed wonton purses",
    group_m2_main1: "Grilled Iberian pork 'Pluma' cut",
    group_m2_main2: "Traditional cod 'al arriero' (garlic & paprika)",
    group_custom_title: "Custom group size or dietary requirements?",
    group_custom_desc:
      "Our menus are tailored for company dinners and groups with flexible party sizes upon request. We can also adapt dishes for guests with allergies, intolerances or dietary preferences with prior notice. Inquire without obligation!",
    btn_inquire_groups: "Inquire for group booking",
    btn_call_groups: "Call +34 924 27 60 84",

    // Contact & Hours
    contact_eyebrow: "Get in Touch",
    contact_title: "Contact & Opening Hours",
    contact_subtitle:
      "Call us directly or send us a WhatsApp message for any inquiry or table reservation.",
    whatsapp_label: "Direct WhatsApp",
    whatsapp_note: "Fast reply via WhatsApp message.",
    whatsapp_btn: "Open WhatsApp chat",
    phone_label: "Restaurant Phone",
    phone_note: "Phone assistance available during our opening hours.",
    phone_btn: "Call now",
    copy_phone_btn: "Copy phone",
    vcard_title: "Digital Contact Card (vCard)",
    vcard_desc: "Save our phone numbers, address, and links directly to your mobile phonebook.",
    btn_save_contact: "Save to Contacts",
    schedule_label: "Weekly Schedule",
    schedule_title: "Our Opening Hours",
    day_tue: "Tuesday",
    day_wed: "Wednesday",
    day_thu: "Thursday",
    day_fri: "Friday",
    day_sat: "Saturday",
    day_sun: "Sunday",
    day_mon: "Monday",
    sunday_hours: "Closed (Weekly rest)",
    monday_hours: "Closed (Weekly rest)",
    schedule_footer:
      "Tuesday to Saturday open all day from 11:30 to midnight (0:00). Closed Sunday and Monday.",
    schedule_holiday_prefix:
      "Opening hours may vary on public holidays. Please check the updated schedule on our",
    schedule_holiday_link: "Google profile",
    
    // Location
    loc_eyebrow: "Find Us",
    loc_title: "Our Location in Badajoz",
    loc_subtitle:
      "We look forward to welcoming you on Avenida de Elvas 6, Local 22 (Badajoz), an easily accessible area with ample free parking, minutes from the University Hospital and UEx Campus.",
    loc_label: "Postal Address",
    loc_landmark: "(Next to the University and University Hospital)",
    loc_country: "Spain",
    loc_directions_btn: "Get directions on Google Maps",
    loc_gps_btn: "Start GPS Navigation",
    loc_copy_btn: "Copy address",
    loc_review_invite_title: "Dined with us recently?",
    loc_review_invite_desc: "Your Google review helps us continue improving and lets other guests discover MariquinA.",
    loc_review_btn: "Leave a Google Review",

    // FAQ
    faq_eyebrow: "Helpful Information",
    faq_title: "Frequently Asked Questions",
    faq_subtitle: "Useful details about table reservations, our outdoor terrace, parking and menu in Badajoz.",
    faq_q1: "Is it necessary to book a table at Restaurante MariquinA?",
    faq_a1: "We strongly recommend booking in advance, particularly for weekend lunch and dinner, large groups, or when ordering our rice dishes. You can book in seconds via WhatsApp (+34 667 60 73 06) or phone (+34 924 27 60 84).",
    faq_q2: "Does the restaurant have an outdoor terrace on Avenida de Elvas?",
    faq_a2: "Yes, we have a spacious, fully equipped outdoor terrace on Avenida de Elvas, ideal for enjoying Badajoz's weather both for daytime lunch and outdoor dinners.",
    faq_q3: "How does the pre-order rice and paella service work?",
    faq_a3: "We prepare seafood rice, black cuttlefish rice, and seafood paella fresh from scratch. They are prepared exclusively upon advance order for a minimum of 2 people.",
    faq_q4: "Do you offer a daily lunch set menu on weekdays?",
    faq_a4: "Yes, from Tuesday to Friday at lunch (non-holidays) we serve our homemade daily menu for 15€ with a choice of starters and mains, bread, drink, and dessert.",
    faq_q5: "Is parking easily accessible near MariquinA in Badajoz?",
    faq_a5: "Yes, Avenida de Elvas has wide streets with plenty of free, easy street parking right around the restaurant.",
    faq_q6: "Where is the restaurant located in Badajoz?",
    faq_a6: "We are located at Avenida De Elvas 6, Local 22 (06006 Badajoz), just minutes away from the Badajoz University Hospital and the University of Extremadura (UEx) campus.",
    faq_q7: "Does MariquinA offer set menus for company gatherings or groups?",
    faq_a7:
      "Yes, we offer two set menus for company dinners and celebrations in Badajoz (45€ and 50€ per guest, VAT included). They include shared starters (such as Maldonado Iberian charcuterie, king prawns or tuna tartare), choice of main course between Iberian meats and fresh fish, homemade desserts and drinks included (Verdejo wine, Viña Puebla, beer, soft drinks and cava). Coffee is not included, and group sizes are flexible upon prior booking.",
    faq_q8: "What are your opening hours and holiday schedule?",
    faq_a8:
      "Our regular hours are Tuesday to Saturday from 11:30 to midnight (0:00), closed Sunday and Monday. Opening hours may vary on public holidays, so we recommend checking our updated schedule on our official Google profile or asking us via WhatsApp.",

    // Reviews & Footer
    rev_eyebrow: "Customer Reviews",
    rev_title_prefix: "What guests say about",
    rev_caption: "26 Google Maps Reviews",
    rev_google_btn: "View on Google",
    rev_leave_btn: "Write a review",
    footer_tagline: "Traditional cuisine restaurant in Badajoz, Spain.",
    footer_addr_label: "Address:",
    footer_phone_label: "Phone:",
    copied_prefix: "Copied",
    today_suffix: ' " (Today)"',
    status_open_week: "Open now · Today from 11:30 to 0:00",
    status_closed_week: "Closed now · Open 11:30 to 0:00",
    status_closed_sun: "Closed on Sundays · Opens Tuesday 11:30 to 0:00",
    status_closed_mon: "Closed on Mondays · Opens Tuesday 11:30 to 0:00",
    mobile_bar_call: "Call",
    mobile_bar_whatsapp: "WhatsApp",
    mobile_bar_maps: "Directions"
  }
};

const REVIEWS_DATA = [
  {
    name: "Juan Carlos Cortés",
    initials: "JC",
    date: {
      es: "Local Guide · Reseña de Google",
      pt: "Local Guide · Avaliação do Google",
      en: "Local Guide · Google Review"
    },
    stars: 5,
    text: {
      es: "Hacía tiempo que no veníamos por Badajoz y venimos por recomendación familiar. El bacalao a la dorada y la pluma ibérica espectaculares. Buenas cantidades en las raciones y personal súper atento. Ya tenemos fichado otro sitio para cuando vengamos por la zona.",
      pt: "Há muito tempo que não vínhamos a Badajoz e viemos por recomendação familiar. O bacalhau dourado e a pluma ibérica são espetaculares. Boas quantidades nas doses e equipa super atenciosa. Já temos outro sítio garantido quando viermos à zona.",
      en: "It had been a while since we visited Badajoz and we came on a family recommendation. The Bacalao Dorado and the Iberian pork pluma were spectacular. Generous portions and super attentive staff. We definitely have a new go-to spot whenever we're in the area."
    }
  },
  {
    name: "Marisa Suarez",
    initials: "MS",
    date: {
      es: "Reseña de Google",
      pt: "Avaliação do Google",
      en: "Google Review"
    },
    stars: 5,
    text: {
      es: "Un lugar estupendo: buena comida, trato agradable, mucho espacio dentro y fuera y rapidez (no esperas para comer). Y con sol, que aquí hay mucho, fuera a la terraza.",
      pt: "Um lugar fantástico: boa comida, atendimento agradável, muito espaço no interior e no exterior e rapidez (não se espera para comer). E com sol, que aqui há muito, cá fora na esplanada.",
      en: "A wonderful place: great food, friendly service, plenty of space inside and outside, and fast service (no waiting to eat). And when it's sunny—which it often is here—out on the terrace."
    }
  },
  {
    name: "Amor Aguilera",
    initials: "AA",
    date: {
      es: "Reseña de Google",
      pt: "Avaliação do Google",
      en: "Google Review"
    },
    stars: 5,
    text: {
      es: "Ir al Restaurante las Marikinas es como ir a casa. Desde hace años llevo visitando este restaurante y puedo decir que nunca decepciona. La cocina buenísima, el trato de los camareros buenísimo (Carlos es un encanto) y Raquel siempre está pendiente de que no falte nada. Es una apuesta segura con una terraza y un trato de diez.",
      pt: "Ir ao Restaurante las Marikinas é como ir a casa. Há anos que visito este restaurante e posso dizer que nunca desilude. A cozinha é excelente, o atendimento dos empregados é ótimo (o Carlos é um encanto) e a Raquel está sempre atenta para que não falte nada. É uma aposta segura com esplanada e atendimento nota dez.",
      en: "Going to Restaurante las Marikinas feels like going home. I've been visiting for years and it never disappoints. Amazing kitchen, wonderful service from the staff (Carlos is lovely), and Raquel always makes sure nothing is missing. A sure bet with a terrace and 10/10 service."
    }
  },
  {
    name: "Cristian Marin",
    initials: "CM",
    date: {
      es: "Reseña de Google",
      pt: "Avaliação do Google",
      en: "Google Review"
    },
    stars: 5,
    text: {
      es: "Exquisito cachopo y abundante, atención muy buena, repetiré.",
      pt: "Cachopo requintado e bem servido, atendimento muito bom, voltarei.",
      en: "Exquisite and generous cachopo, very good service, I will definitely come back."
    }
  }
];

/**
 * Renderiza las tarjetas de reseñas en el idioma activo
 */
function renderReviews() {
  const container = document.getElementById("reviewsContainer");
  if (!container) return;

  container.innerHTML = REVIEWS_DATA.map((review) => {
    const starsStr = "★".repeat(review.stars) + "☆".repeat(5 - review.stars);
    const reviewDate = review.date[currentLang] || review.date.es;
    const reviewText = review.text[currentLang] || review.text.es;

    return `
      <article class="review-card">
        <div>
          <div class="review-header">
            <div class="reviewer-meta">
              <div class="reviewer-avatar" aria-hidden="true">${review.initials}</div>
              <div>
                <div class="reviewer-name">${review.name}</div>
                <span class="review-time">${reviewDate}</span>
              </div>
            </div>
            <div class="review-stars" aria-label="${review.stars} / 5">${starsStr}</div>
          </div>
        </div>
        <p class="review-text">“${reviewText}”</p>
      </article>
    `;
  }).join("");
}

/**
 * Calcula si MariquinA está abierto ahora mismo según la hora de Madrid/España
 */
function updateScheduleAndLiveStatus() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
  const now = new Date();

  const formatter = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false
  });

  const parts = formatter.formatToParts(now);
  const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "0", 10);
  const minute = parseInt(parts.find((p) => p.type === "minute")?.value || "0", 10);

  const madridDateStr = now.toLocaleString("en-US", { timeZone: "Europe/Madrid" });
  const madridDate = new Date(madridDateStr);
  const dayIndex = madridDate.getDay();

  const rows = document.querySelectorAll(".schedule-row");
  rows.forEach((row) => {
    const rowDay = parseInt(row.getAttribute("data-day"), 10);
    if (rowDay === dayIndex) {
      row.classList.add("is-today");
    } else {
      row.classList.remove("is-today");
    }
  });

  const currentMinutes = hour * 60 + minute;
  const openTime = 11 * 60 + 30;
  const closeTimeWeek = 24 * 60;

  let isOpen = false;
  let statusText = "";

  if (dayIndex >= 2 && dayIndex <= 6) {
    if (currentMinutes >= openTime && currentMinutes < closeTimeWeek) {
      isOpen = true;
      statusText = t.status_open_week;
    } else {
      isOpen = false;
      statusText = t.status_closed_week;
    }
  } else if (dayIndex === 0) {
    isOpen = false;
    statusText = t.status_closed_sun;
  } else {
    isOpen = false;
    statusText = t.status_closed_mon;
  }

  const dotEl = document.getElementById("liveStatusDot");
  const textEl = document.getElementById("liveStatusText");
  if (dotEl && textEl) {
    dotEl.classList.toggle("is-open", isOpen);
    dotEl.classList.toggle("is-closed", !isOpen);
    textEl.textContent = statusText;
  }
}

/**
 * Filtros de categoría de la carta
 */
function initMenuFilters() {
  const filterBtns = document.querySelectorAll(".menu-filter-btn");
  const categoryCards = document.querySelectorAll(".menu-category-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      categoryCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/**
 * Aplica el idioma seleccionado (es / en) a toda la página
 */
function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "es";
  localStorage.setItem("mariquina_lang", currentLang);
  document.documentElement.lang = currentLang;

  const t = TRANSLATIONS[currentLang];
  document.documentElement.style.setProperty("--today-label", t.today_suffix);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isSelected = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  renderReviews();
  updateScheduleAndLiveStatus();
}

/**
 * Inicializa el selector de idioma ES / EN
 */
function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      if (selectedLang) {
        applyLanguage(selectedLang);
      }
    });
  });
}

/**
 * Inicializa botones de copiar al portapapeles (teléfono y dirección)
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("copyToast");
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const valueToCopy = btn.getAttribute("data-copy");
      if (!valueToCopy) return;
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      try {
        await navigator.clipboard.writeText(valueToCopy);
        showToast(`${t.copied_prefix}: ${valueToCopy}`);
      } catch {
        showToast(valueToCopy);
      }
    });
  });
}

/**
 * Menú desplegable en móviles
 */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mainNav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Seguimiento de conversiones y clics en Google Analytics (GA4)
 * Diseñado con eventos pasivos para garantizar que jamás interfiera
 * en el funcionamiento natural ni en la apertura de los enlaces.
 */
function initAnalyticsTracking() {
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target.closest("[data-ga-event]");
      if (!target) return;

      const eventName = target.getAttribute("data-ga-event");
      const eventLocation = target.getAttribute("data-ga-location") || "general";
      const buttonText = (target.textContent || "").trim().replace(/\s+/g, " ").substring(0, 50);
      const destinationUrl = target.getAttribute("href") || "";

      if (typeof window.gtag === "function") {
        try {
          window.gtag("event", eventName, {
            ubicacion: eventLocation,
            texto_boton: buttonText,
            destino: destinationUrl,
            transport_type: "beacon"
          });
        } catch {
          // Seguro: no bloquea la navegación bajo ninguna circunstancia
        }
      }
    },
    { passive: true }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  applyLanguage(currentLang);
  initMenuFilters();
  initCopyButtons();
  initMobileMenu();
  initAnalyticsTracking();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
