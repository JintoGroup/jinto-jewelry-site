/* Jinto Jewelry 首饰批发站 v2 · 三语 / 莫币零售价 / 整单阶梯 / 选品清单
   数据源：XP全量价格清单20261205-2.xlsx 表二「价格总表」
   - 全站仅展示莫币零售价（取整、不显示小数），不展示批发价 / US$ / ¥
   - 阶梯按整单合计件数：200 / 500 / 1000 → 10% / 15% / 20%
   - 整单合计 200 件起订（单款数量不限，只看清单总数）；未达 200 件时锁定导出/复制/发送
   ================================================================ */
(function () {
  "use strict";

  var data = window.SITE_DATA;
  var site = data.site;
  var LANGS = ["zh", "en", "pt"];
  var LANG_LABEL = { zh: "中", en: "EN", pt: "PT" };
  var LANG_FULL = { zh: "中文", en: "English", pt: "Português" };
  var params = new URLSearchParams(location.search);

  var urlLang = params.get("lang");
  var lang = "zh";
  if (LANGS.indexOf(urlLang) !== -1) {
    lang = urlLang;
    try { localStorage.setItem("xp-lang", lang); } catch (e) {}
  } else {
    try { lang = localStorage.getItem("xp-lang") || "zh"; } catch (e) {}
  }
  if (LANGS.indexOf(lang) === -1) lang = "zh";

  // ==================== 三语字典 ====================
  var I18N = {
    zh: {
      nav_products: "产品", nav_categories: "品类", nav_wholesale: "批发政策", nav_about: "关于我们",
      nav_downloads: "价格表", nav_contact: "联系我们", rfq: "选品清单", quote_now: "发送清单",
      notice_text: "全站仅展示莫币零售价 · 整单 200 件起订（单款数量不限）· 200/500/1000 件享 10%/15%/20% 优惠",
      brand_tag: "时尚首饰 · 批发供应",
      hero_eyebrow: "{styles} 款现货 · 支持混批选购",
      hero_title: "时尚首饰，莫桑比克批发供货",
      hero_sub: "Jinto 首饰 · 马普托",
      hero_desc: "耳饰、吊坠、项链、手链、戒指、套装全品类供应。全站只标莫币零售价，按整单数量自动享阶梯优惠，选好产品与数量即可导出清单发给销售。",
      hero_cta: "开始选品", hero_cta2: "查看批发优惠",
      hs1: "在售款式", hs2: "一级品类", hs3: "起订量", hs4: "最高优惠", moq_display: "200 件",
      cat_title: "按品类选购", cat_desc: "{cats} 个一级品类，从耳饰到首饰套装，支持跨品类混批。",
      feat_title: "推荐 / 热卖款", feat_desc: "来自中文站精选款式，已按新价格表重新上架。",
      why_title: "为什么选择我们", why_desc: "面向批发买家与零售门店的供货方案",
      why1_t: "莫币零售价", why1_d: "全站只标注莫币零售价，方便核算成本。",
      why2_t: "阶梯优惠", why2_d: "整单 200 件 9 折、500 件 85 折、1000 件 8 折，数量越多优惠越多。",
      why3_t: "支持混批", why3_d: "不同款式、品类可合并计算整单数量，灵活凑单达到阶梯。",
      why4_t: "现货直供", why4_d: "海量现货，多款式多材质，可灵活搭配下单。",
      why5_t: "中国集货", why5_d: "中国集中采购、统一验货，可空运或海运，运费实报实销。",
      why6_t: "人工跟进", why6_d: "清单由销售人工确认报价，不在线成交，避免误差。",
      cta_title: "准备好了？把选好的清单发给我们",
      cta_desc: "选品 → 填数量（整单满 200 件）→ 导出 Excel/CSV → WhatsApp 或微信发送，销售按阶梯给你正式报价。",
      cta_btn: "打开选品清单", cta_btn2: "联系销售",
      page_title: "全部产品",
      page_desc: "{styles} 款时尚首饰，按价格区间分低 / 中 / 高 / 豪华四档，仅展示莫币零售价。",
      search_ph: "搜索型号、材质或款式…", filter_all: "全部", result_prefix: "款产品",
      sort_default: "默认排序", sort_price_asc: "价格从低到高", sort_price_desc: "价格从高到低",
      load_more: "加载更多", empty_result: "没有找到匹配的产品，换个关键词试试。",
      back: "返回产品列表", brand: "品牌", model: "型号", material: "材质", specs: "规格",
      desc_title: "产品描述",
      price_label: "莫币零售价", price_ask: "询价", unit_piece: "/ 件",
      tier_title: "整单数量阶梯", tier_qty: "整单合计件数", tier_price: "折后零售价", tier_off: "优惠",
      tier_note: "折扣按整单合计件数计算；200 件起订，200 件以下订单不接。最终报价由销售确认。",
      qty: "数量", add_to_list: "加入选品清单", view_list: "查看选品清单",
      inquire: "WhatsApp 咨询", inquire_btn: "WhatsApp 咨询此款", inquire_btn2: "复制微信号",
      related: "同品类推荐", not_found: "没有找到该产品。",
      rfq_page_title: "我的选品清单",
      rfq_page_desc: "单款数量自由填写，只要清单合计满 200 件即可下单；系统按 200 / 500 / 1000 件自动计算 10% / 15% / 20% 优惠与合计。",
      col_sku: "型号", col_product: "产品", col_unit: "零售价", col_qty: "数量",
      col_off: "整单折扣", col_subtotal: "小计", col_actions: "操作",
      empty_cart: "清单还是空的", empty_cart_d: "在产品页点击「加入选品清单」开始选品。",
      browse_products: "去选产品", clear_cart: "清空清单", remove: "移除",
      summary: "清单汇总", total_items: "共 {n} 款", total_qty: "共 {n} 件",
      subtotal: "原价合计", discount: "批发优惠", grand_total: "折后合计",
      export_csv: "导出 CSV", export_excel: "导出 Excel",
      copy: "复制清单文本", copied: "已复制",
      export_note: "导出文件含莫币零售价、整单折扣、小计与合计，可直接发给销售核对。",
      wh_title: "批发政策与阶梯优惠", wh_desc: "透明的价格与订货规则，方便你核算成本",
      wh_moq_t: "起订量", wh_moq_d: "整单合计 200 件起订，200 件以下订单不接；支持跨品类混批凑量。",
      wh_tier_t: "数量阶梯", wh_tier_d: "按整单合计件数：200 件 -10%、500 件 -15%、1000 件 -20%。",
      wh_mix_t: "混批规则", wh_mix_d: "支持跨品类、跨材质混批，整单数量合并计算，统一享受对应阶梯优惠。",
      wh_custom_t: "定制服务", wh_custom_d: "多款式、多材质现货，可按清单灵活搭配下单，交期与费用另行确认。",
      wh_ship_t: "交付方式", wh_ship_d: "中国集货统一验货，可空运或海运至莫桑比克及周边国家，运费实报实销。",
      wh_pay_t: "报价与付款", wh_pay_d: "网站仅展示莫币零售价；批发价另附内部报价表用于招商加盟，正式报价由销售确认。",
      tbl_qty: "整单件数", tbl_off: "优惠幅度", tbl_example: "示例折后价（基准 100）",
      about_title: "关于我们", about_desc: "专注时尚首饰批发供应，连接中国制造与南部非洲市场。",
      about_p1: "我们提供耳饰、吊坠、项链、手链、戒指、首饰套装等 {cats} 个一级品类、{styles} 款现货，面向批发商、零售商与品牌方供货。",
      about_p2: "全站仅展示莫币零售价，并按建议零售价区间划分低 / 中 / 高 / 豪华四档；整单 200 件起订，200 / 500 / 1000 件享 10% / 15% / 20% 优惠，支持混批选购。",
      about_p3: "本站为选品与询价工具，不在线成交。选好产品后通过 WhatsApp、微信或企业微信客服把清单发给销售，我们人工核对库存并出具正式报价。",
      contact_title: "联系我们", contact_desc: "把选品清单发给我们，获取正式报价与交期",
      ch1_t: "WhatsApp", ch1_d: "最快响应，直接发送导出的清单文件。",
      ch2_t: "微信", ch2_d: "复制微信号添加，或扫描二维码。",
      ch3_t: "企业微信客服", ch3_d: "在线客服通道，适合工作日咨询。",
      ch_email: "邮箱", ch_btn_wa: "打开 WhatsApp", ch_btn_copy: "复制微信号", ch_btn_chat: "打开在线客服",
      qr_hint: "扫码添加微信",
      dl_title: "零售价表下载", dl_desc: "按品类导出完整零售价表（CSV），含型号、材质、价格档位与莫币零售价。",
      dl_all: "全部产品零售价表", dl_hint: "导出后可用 Excel 打开，便于比价与内部归档。",
      cat_title2: "产品分类目录", cat_desc2: "点击品类查看该分类下的全部款式与零售价。",
      footer_about: "时尚首饰批发供应，莫币明码零售价，量大从优。",
      footer_note: "本站为选品与询价工具，仅展示莫币零售价，不在线成交。",
      logistics_inline: "中国集货 · 可空运 / 海运 · 运费实报实销",
      condition_new: "全新", condition_label: "成色",
      added: "已加入", added_toast: "已加入选品清单", removed: "已移除", cleared: "清单已清空",
      price_incl: "莫币零售价 · 整单 200 件起订 · 量大自动优惠", orig_price: "原价",
      all_rights: "保留所有权利",
      tier_filter: "价格档位", tier_all: "全部档位", tier_tag: "档位",
      moq_label: "整单 200 件起订",
      moq_warn: "当前整单 {n} 件，未满 200 件起订量（还差 {d} 件）。200 件以下订单不接。",
      moq_ok: "整单 {n} 件，已达起订量，当前享受 {off}% 优惠。",
      moq_lock: "未达 200 件起订量，导出清单与发送给销售已锁定；继续加购凑够 200 件即可解锁。",
      retail_only: "本站仅展示莫币零售价；批发价表仅供招商加盟内部使用，不对外发布。",
      tier_tip: "档位按建议零售价区间划分，与颜色、材质、品类无关。",
      qty_hint: "单款数量不限 · 整单合计满 200 件起订",
      "faq_title": "常见问题", "faq_sub": "关于起订量、价格、物流与下单的常见问题", "faq_q1": "起订量是多少？", "faq_a1": "整单 200 件起订（单款数量不限），支持跨品类、跨材质混批凑量。200/500/1000 件分别享 10%/15%/20% 阶梯优惠。", "faq_q2": "网站价格是最终价吗？", "faq_a2": "本站仅展示莫币（MZN）零售价，进一法取整不显示小数。批发价另附内部报价表，正式报价由销售确认。", "faq_q3": "如何下单？", "faq_a3": "在选品清单中挑选款式、填写数量，导出 Excel/CSV 清单后通过 WhatsApp 或微信发给销售，人工核对库存并出具正式报价。", "faq_q4": "物流与交期多久？", "faq_a4": "中国集货统一验货，可空运或海运至莫桑比克及周边国家，运费实报实销。交期以双方书面沟通确认为准。", "faq_q5": "支持定制或混批吗？", "faq_a5": "支持跨品类、跨材质混批，整单数量合并计算享受对应优惠；多款式现货可按清单灵活搭配下单。", "faq_q6": "如何联系销售？", "faq_a6": "通过 WhatsApp、微信或企业微信客服联系销售团队，最快响应为 WhatsApp，直接发送导出的清单文件即可。"
    },
    en: {
      nav_products: "Products", nav_categories: "Categories", nav_wholesale: "Wholesale", nav_about: "About us",
      nav_downloads: "Price list", nav_contact: "Contact", rfq: "My list", quote_now: "Send list",
      notice_text: "MZN retail prices only · MOQ 200 pcs per order (any qty per item) · 200/500/1000 pcs get 10%/15%/20% off",
      brand_tag: "Fashion jewelry · wholesale supply",
      hero_eyebrow: "{styles} styles in stock · mixed lots in stock",
      hero_title: "Fashion jewelry wholesale for Mozambique",
      hero_sub: "Jinto Jewelry · Maputo",
      hero_desc: "Earrings, pendants, necklaces, bracelets, rings and sets. MZN retail prices only, with automatic discounts based on total order quantity. Pick styles and quantities, then export your list to sales.",
      hero_cta: "Start selecting", hero_cta2: "See volume discounts",
      hs1: "Styles", hs2: "Categories", hs3: "Min. order", hs4: "Max. discount", moq_display: "200 pcs",
      cat_title: "Shop by category", cat_desc: "{cats} categories from earrings to jewelry sets; mixed lots welcome.",
      feat_title: "Featured / best sellers", feat_desc: "Selected styles from the Chinese site, re-listed with the new price table.",
      why_title: "Why buy from us", why_desc: "Supply built for wholesalers and retail stores",
      why1_t: "MZN retail price", why1_d: "Only MZN retail prices are shown — easy to budget.",
      why2_t: "Volume discounts", why2_d: "10% off at 200 pcs, 15% at 500, 20% at 1000 per total order.",
      why3_t: "Mixed lots", why3_d: "Combine styles and categories to reach the next tier on your total order.",
      why4_t: "Private label", why4_d: "Large in-stock selection across styles and materials for flexible mixed orders.",
      why5_t: "China consolidation", why5_d: "Sourced and inspected in China, air or sea freight, freight charged at cost.",
      why6_t: "Human follow-up", why6_d: "Sales confirms every quote manually — no checkout errors.",
      cta_title: "Ready? Send us your selection",
      cta_desc: "Select → set quantities (200 pcs minimum per order) → export Excel/CSV → send via WhatsApp or WeChat. We reply with a formal quote.",
      cta_btn: "Open my list", cta_btn2: "Contact sales",
      page_title: "All products",
      page_desc: "{styles} styles grouped into Entry / Classic / Premium / Luxury price tiers. MZN retail prices only.",
      search_ph: "Search model, material or style…", filter_all: "All", result_prefix: "styles",
      sort_default: "Default", sort_price_asc: "Price: low to high", sort_price_desc: "Price: high to low",
      load_more: "Load more", empty_result: "No matching products. Try another keyword.",
      back: "Back to products", brand: "Brand", model: "Model", material: "Material", specs: "Specs",
      desc_title: "Product description",
      price_label: "MZN retail price", price_ask: "On request", unit_piece: "/ pc",
      tier_title: "Total-order volume tiers", tier_qty: "Total order pcs", tier_price: "Discounted retail", tier_off: "Discount",
      tier_note: "Discounts apply to total order quantity. MOQ 200 pcs; orders below 200 pcs are not accepted. Final quote confirmed by sales.",
      qty: "Qty", add_to_list: "Add to list", view_list: "View my list",
      inquire: "WhatsApp", inquire_btn: "Ask about this item", inquire_btn2: "Copy WeChat ID",
      related: "More in this category", not_found: "Product not found.",
      rfq_page_title: "My selection",
      rfq_page_desc: "Set any quantity per item — only the total list must reach 200 pcs. Discounts of 10% / 15% / 20% apply automatically at 200 / 500 / 1000 pcs.",
      col_sku: "Model", col_product: "Product", col_unit: "Retail price", col_qty: "Qty",
      col_off: "Order discount", col_subtotal: "Subtotal", col_actions: "",
      empty_cart: "Your list is empty", empty_cart_d: "Click 'Add to list' on any product to start.",
      browse_products: "Browse products", clear_cart: "Clear list", remove: "Remove",
      summary: "Summary", total_items: "{n} styles", total_qty: "{n} pcs",
      subtotal: "List total", discount: "Volume savings", grand_total: "Total after discount",
      export_csv: "Export CSV", export_excel: "Export Excel",
      copy: "Copy list text", copied: "Copied",
      export_note: "Exports include MZN retail price, order discount, subtotal and total — ready to send to sales.",
      wh_title: "Wholesale policy & volume discounts", wh_desc: "Transparent pricing and ordering rules to plan your cost",
      wh_moq_t: "Minimum order", wh_moq_d: "200 pcs minimum per total order; orders below 200 pcs are not accepted. Mix categories to reach the minimum.",
      wh_tier_t: "Volume tiers", wh_tier_d: "By total order quantity: -10% at 200 pcs, -15% at 500, -20% at 1000.",
      wh_mix_t: "Mixed lots", wh_mix_d: "Mix categories and materials. Total quantity is combined and one tier applies to the whole order.",
      wh_custom_t: "Customization", wh_custom_d: "Multiple styles and materials in stock for flexible mixed orders; lead time and cost quoted separately.",
      wh_ship_t: "Delivery", wh_ship_d: "Consolidated and inspected in China; air or sea freight to Mozambique and neighbours, freight at cost.",
      wh_pay_t: "Quotes & payment", wh_pay_d: "The site shows MZN retail prices only. Wholesale prices are kept in a separate internal sheet for franchise partners; sales confirms the formal quote.",
      tbl_qty: "Total order pcs", tbl_off: "Discount", tbl_example: "Example price (base 100)",
      about_title: "About us", about_desc: "Fashion jewelry wholesale, connecting Chinese manufacturing with Southern Africa.",
      about_p1: "We supply {styles} in-stock styles across {cats} categories — earrings, pendants, necklaces, bracelets, rings, sets and more — for wholesalers, retailers and brands.",
      about_p2: "The site shows MZN retail prices only, grouped into Entry / Classic / Premium / Luxury tiers by price band. MOQ 200 pcs, with 10% / 15% / 20% off at 200 / 500 / 1000 pcs. Mixed lots are supported.",
      about_p3: "This site is a selection and enquiry tool, not a checkout. Send your list via WhatsApp, WeChat or WeCom and our sales team will confirm stock and issue a formal quote.",
      contact_title: "Contact us", contact_desc: "Send your selection for a formal quote and lead time",
      ch1_t: "WhatsApp", ch1_d: "Fastest response — send the exported list directly.",
      ch2_t: "WeChat", ch2_d: "Copy our ID to add us, or scan the QR code.",
      ch3_t: "WeCom live chat", ch3_d: "Online chat, best during business hours.",
      ch_email: "Email", ch_btn_wa: "Open WhatsApp", ch_btn_copy: "Copy WeChat ID", ch_btn_chat: "Open live chat",
      qr_hint: "Scan to add us on WeChat",
      dl_title: "Retail price list", dl_desc: "Export full retail price lists by category (CSV) with model, material, price tier and MZN retail price.",
      dl_all: "All products retail price list", dl_hint: "Open in Excel for comparison and internal archiving.",
      cat_title2: "Category directory", cat_desc2: "Choose a category to see all styles and retail prices.",
      footer_about: "Fashion jewelry wholesale. Clear MZN retail prices, better rates for volume.",
      footer_note: "Selection & enquiry tool. MZN retail prices only; no online checkout.",
      logistics_inline: "Consolidated in China · air / sea freight · freight at cost",
      condition_new: "Brand new", condition_label: "Condition",
      added: "Added", added_toast: "Added to your list", removed: "Removed", cleared: "List cleared",
      price_incl: "MZN retail price · MOQ 200 pcs · volume discounts apply", orig_price: "List price",
      all_rights: "All rights reserved",
      tier_filter: "Price tier", tier_all: "All tiers", tier_tag: "Tier",
      moq_label: "MOQ 200 pcs / order",
      moq_warn: "Your order is {n} pcs — below the 200 pcs minimum ({d} more needed). Orders below 200 pcs are not accepted.",
      moq_ok: "Total order {n} pcs — minimum reached, {off}% discount applies.",
      moq_lock: "Below the 200 pcs minimum — exporting and sending the list are locked. Add more items to reach 200 pcs.",
      retail_only: "This site shows MZN retail prices only; the wholesale price sheet is internal, for franchise partners.",
      tier_tip: "Tiers are defined by retail price bands only, not by colour, material or category.",
      qty_hint: "Any qty per item · 200 pcs min. for the whole order",
      "faq_title": "FAQ", "faq_sub": "Common questions about MOQ, pricing, logistics and ordering", "faq_q1": "What is the minimum order quantity?", "faq_a1": "MOQ is 200 pcs per order (any quantity per item). Mixed categories and materials count together; 200/500/1000 pcs get 10%/15%/20% off.", "faq_q2": "Are the site prices final?", "faq_a2": "The site shows Mozambican metical (MZN) retail prices only, rounded up with no decimals. Wholesale prices are on an internal sheet, confirmed by sales.", "faq_q3": "How do I place an order?", "faq_a3": "Pick styles and quantities in the selection list, export an Excel/CSV list and send it via WhatsApp or WeChat. Sales verify stock and issue a formal quote.", "faq_q4": "What are the shipping and lead times?", "faq_a4": "Goods are consolidated and inspected in China, then shipped by air or sea to Mozambique and neighbouring countries; freight is charged at cost. Lead time is confirmed in writing.", "faq_q5": "Do you support mixed or custom orders?", "faq_a5": "Yes — mixed categories and materials are combined for the tier discount. Many in-stock styles can be configured to order.", "faq_q6": "How do I contact sales?", "faq_a6": "Reach us via WhatsApp, WeChat or WeCom. WhatsApp is fastest — just send your exported list file."
    },
    pt: {
      nav_products: "Produtos", nav_categories: "Categorias", nav_wholesale: "Atacado", nav_about: "Sobre nós",
      nav_downloads: "Tabela de preços", nav_contact: "Contacto", rfq: "A minha lista", quote_now: "Enviar lista",
      notice_text: "Apenas preços de varejo em MZN · mín. 200 un. por encomenda (qualquer qtd. por artigo) · 200/500/1000 un. com -10%/-15%/-20%",
      brand_tag: "Joias de moda · fornecimento por atacado",
      hero_eyebrow: "{styles} modelos em stock · lotes mistos em stock",
      hero_title: "Joias por atacado para Moçambique",
      hero_sub: "Jinto Jewelry · Maputo",
      hero_desc: "Brincos, pingentes, colares, pulseiras, anéis e conjuntos. Apenas preços de varejo em MZN, com descontos automáticos pela quantidade total da encomenda. Escolha modelos e quantidades e exporte a lista para as vendas.",
      hero_cta: "Começar a escolher", hero_cta2: "Ver descontos",
      hs1: "Modelos", hs2: "Categorias", hs3: "Encomenda mín.", hs4: "Desconto máx.", moq_display: "200 un.",
      cat_title: "Comprar por categoria", cat_desc: "{cats} categorias, de brincos a conjuntos; lotes mistos disponíveis.",
      feat_title: "Destaques / mais vendidos", feat_desc: "Modelos selecionados do site chinês, repostos com a nova tabela de preços.",
      why_title: "Porquê comprar connosco", why_desc: "Fornecimento pensado para atacadistas e lojas",
      why1_t: "Preço de varejo MZN", why1_d: "O site mostra apenas preços de varejo em MZN.",
      why2_t: "Descontos por volume", why2_d: "-10% às 200 un., -15% às 500, -20% às 1000 por encomenda total.",
      why3_t: "Lotes mistos", why3_d: "Combine modelos e categorias para atingir o escalão na quantidade total.",
      why4_t: "Marca própria", why4_d: "Amplo stock de estilos e materiais para encomendas mistas flexíveis.",
      why5_t: "Consolidação na China", why5_d: "Compras e inspeção na China; frete aéreo ou marítimo, com custo real de frete.",
      why6_t: "Acompanhamento humano", why6_d: "As vendas confirmam cada cotação manualmente, sem erros de checkout.",
      cta_title: "Pronto? Envie-nos a sua seleção",
      cta_desc: "Escolha → defina quantidades (mín. 200 un. por encomenda) → exporte Excel/CSV → envie por WhatsApp ou WeChat. Respondemos com uma cotação formal.",
      cta_btn: "Abrir a minha lista", cta_btn2: "Contactar vendas",
      page_title: "Todos os produtos",
      page_desc: "{styles} modelos em quatro faixas de preço: Entrada / Clássico / Premium / Luxo. Apenas preços de varejo em MZN.",
      search_ph: "Pesquisar modelo, material ou estilo…", filter_all: "Todos", result_prefix: "modelos",
      sort_default: "Ordem predefinida", sort_price_asc: "Preço: mais baixo", sort_price_desc: "Preço: mais alto",
      load_more: "Carregar mais", empty_result: "Sem resultados. Experimente outra pesquisa.",
      back: "Voltar aos produtos", brand: "Marca", model: "Modelo", material: "Material", specs: "Especificações",
      desc_title: "Descrição do produto",
      price_label: "Preço de varejo MZN", price_ask: "Sob consulta", unit_piece: "/ un.",
      tier_title: "Escalões por encomenda total", tier_qty: "Unidades totais", tier_price: "Varejo com desconto", tier_off: "Desconto",
      tier_note: "Os descontos aplicam-se à quantidade total da encomenda. Mínimo 200 un.; encomendas abaixo de 200 un. não são aceites. Cotação final confirmada pelas vendas.",
      qty: "Qtd.", add_to_list: "Adicionar à lista", view_list: "Ver a minha lista",
      inquire: "WhatsApp", inquire_btn: "Consultar este artigo", inquire_btn2: "Copiar ID WeChat",
      related: "Mais desta categoria", not_found: "Produto não encontrado.",
      rfq_page_title: "A minha seleção",
      rfq_page_desc: "Defina qualquer quantidade por artigo — só o total da lista precisa de atingir 200 un. Descontos de 10% / 15% / 20% às 200 / 500 / 1000 un.",
      col_sku: "Modelo", col_product: "Produto", col_unit: "Preço de varejo", col_qty: "Qtd.",
      col_off: "Desconto total", col_subtotal: "Subtotal", col_actions: "",
      empty_cart: "A sua lista está vazia", empty_cart_d: "Clique em 'Adicionar à lista' num produto para começar.",
      browse_products: "Ver produtos", clear_cart: "Limpar lista", remove: "Remover",
      summary: "Resumo", total_items: "{n} modelos", total_qty: "{n} un.",
      subtotal: "Total sem desconto", discount: "Poupança por volume", grand_total: "Total com desconto",
      export_csv: "Exportar CSV", export_excel: "Exportar Excel",
      copy: "Copiar texto da lista", copied: "Copiado",
      export_note: "O ficheiro inclui preço de varejo MZN, desconto da encomenda, subtotal e total — pronto para enviar às vendas.",
      wh_title: "Política de atacado e descontos", wh_desc: "Preços e regras transparentes para planear os seus custos",
      wh_moq_t: "Encomenda mínima", wh_moq_d: "Mínimo 200 un. por encomenda total; encomendas abaixo de 200 un. não são aceites. Misture categorias para atingir o mínimo.",
      wh_tier_t: "Escalões de volume", wh_tier_d: "Por quantidade total: -10% às 200 un., -15% às 500, -20% às 1000.",
      wh_mix_t: "Lotes mistos", wh_mix_d: "Misture categorias e materiais. A quantidade total é somada e aplica-se um único escalão a toda a encomenda.",
      wh_custom_t: "Personalização", wh_custom_d: "Vários estilos e materiais em stock para encomendas mistas flexíveis; prazo e custo cotados à parte.",
      wh_ship_t: "Entrega", wh_ship_d: "Consolidação e inspeção na China; frete aéreo ou marítimo para Moçambique e países vizinhos, com custo real.",
      wh_pay_t: "Cotações e pagamento", wh_pay_d: "O site mostra apenas preços de varejo em MZN. Os preços de atacado ficam numa folha interna para parceiros de franchising; as vendas confirmam a cotação formal.",
      tbl_qty: "Unidades totais", tbl_off: "Desconto", tbl_example: "Preço de exemplo (base 100)",
      about_title: "Sobre nós", about_desc: "Joias de moda por atacado, ligando a produção chinesa à África Austral.",
      about_p1: "Fornecemos {styles} modelos em stock em {cats} categorias — brincos, pingentes, colares, pulseiras, anéis, conjuntos e mais — para atacadistas, retalhistas e marcas.",
      about_p2: "O site mostra apenas preços de varejo em MZN, agrupados em faixas Entrada / Clássico / Premium / Luxo. Mínimo 200 un., com -10% / -15% / -20% às 200 / 500 / 1000 un. Lotes mistos são aceites.",
      about_p3: "Este site é uma ferramenta de seleção e consulta, não uma loja com pagamento. Envie a lista por WhatsApp, WeChat ou WeCom e a nossa equipa confirma o stock e emite a cotação formal.",
      contact_title: "Contacto", contact_desc: "Envie a sua seleção para receber cotação formal e prazo",
      ch1_t: "WhatsApp", ch1_d: "Resposta mais rápida — envie diretamente o ficheiro exportado.",
      ch2_t: "WeChat", ch2_d: "Copie o nosso ID para adicionar, ou leia o código QR.",
      ch3_t: "Chat WeCom", ch3_d: "Atendimento online, ideal em horário de expediente.",
      ch_email: "E-mail", ch_btn_wa: "Abrir WhatsApp", ch_btn_copy: "Copiar ID WeChat", ch_btn_chat: "Abrir chat",
      qr_hint: "Ler código para adicionar no WeChat",
      dl_title: "Descarregar tabela de varejo", dl_desc: "Exporte tabelas completas por categoria (CSV) com modelo, material, faixa de preço e preço de varejo MZN.",
      dl_all: "Tabela de todos os produtos", dl_hint: "Abra no Excel para comparar e arquivar.",
      cat_title2: "Diretório de categorias", cat_desc2: "Escolha uma categoria para ver todos os modelos e preços de varejo.",
      footer_about: "Joias por atacado. Preços de varejo MZN claros, melhores condições por volume.",
      footer_note: "Ferramenta de seleção e consulta. Apenas preços de varejo MZN, sem pagamento online.",
      logistics_inline: "Consolidado na China · frete aéreo / marítimo · custo real",
      condition_new: "Novo", condition_label: "Estado",
      added: "Adicionado", added_toast: "Adicionado à lista", removed: "Removido", cleared: "Lista limpa",
      price_incl: "Preço de varejo MZN · mín. 200 un. · descontos por volume", orig_price: "Preço base",
      all_rights: "Todos os direitos reservados",
      tier_filter: "Faixa de preço", tier_all: "Todas", tier_tag: "Faixa",
      moq_label: "Mín. 200 un. / encomenda",
      moq_warn: "A encomenda tem {n} un. — abaixo do mínimo de 200 un. (faltam {d}). Encomendas abaixo de 200 un. não são aceites.",
      moq_ok: "Encomenda total de {n} un. — mínimo atingido, desconto de {off}% aplicado.",
      moq_lock: "Abaixo do mínimo de 200 un. — exportação e envio da lista bloqueados. Adicione artigos até atingir 200 un.",
      retail_only: "Este site mostra apenas preços de varejo em MZN; a folha de preços de atacado é interna, para parceiros de franchising.",
      tier_tip: "As faixas são definidas apenas pelo preço de varejo, não por cor, material ou categoria.",
      qty_hint: "Qualquer qtd. por artigo · mín. 200 un. no total",
      "faq_title": "Perguntas frequentes", "faq_sub": "Perguntas comuns sobre quantidade mínima, preços, logística e encomendas", "faq_q1": "Qual é a quantidade mínima?", "faq_a1": "Mínimo de 200 unidades por encomenda (qualquer quantidade por artigo). Categorias e materiais mistos contam juntos; 200/500/1000 un. têm 10%/15%/20% de desconto.", "faq_q2": "Os preços do site são finais?", "faq_a2": "O site mostra apenas preços de varejo em meticais (MZN), arredondados sem decimais. Os preços de atacado estão numa folha interna, confirmados pelas vendas.", "faq_q3": "Como faço uma encomenda?", "faq_a3": "Escolha artigos e quantidades na lista, exporte Excel/CSV e envie por WhatsApp ou WeChat. As vendas verificam o stock e emitem a cotação.", "faq_q4": "Quais são os prazos de envio?", "faq_a4": "As mercadorias são consolidadas e inspecionadas na China e enviadas por via aérea ou marítima para Moçambique e países vizinhos; o frete é cobrado a custo. O prazo é confirmado por escrito.", "faq_q5": "Apoiam encomendas mistas ou personalizadas?", "faq_a5": "Sim — categorias e materiais mistos combinam para o desconto. Muitos artigos em stock podem ser configurados por encomenda.", "faq_q6": "Como contacto as vendas?", "faq_a6": "Contacte-nos via WhatsApp, WeChat ou WeCom. O WhatsApp é o mais rápido — basta enviar o ficheiro da lista exportada."
    }
  };

  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return s;
  }
  function val(f) { return f && f[lang] ? f[lang] : (f && f.en ? f.en : ""); }
  function matVal(p) { var m = p && p.material; return !m ? "" : (typeof m === "string" ? m : val(m)); }
  function matAll(p) { var m = p && p.material; return !m ? "" : (typeof m === "string" ? m : [m.zh, m.en, m.pt].join(" ")); }
  function subVal(p) { var s = p && p.subcategory; return !s ? "" : (typeof s === "string" ? s : val(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function withShare(href) { return window.withShare ? window.withShare(href) : href; }

  // ==================== 价格：仅莫币零售价，整数 ====================
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function ceilNum(n) { return Math.ceil(n - 1e-9); }
  function money(n) { return n == null ? t("price_ask") : "MT " + fmt(n); }
  function priceOf(p) { return p.price == null ? null : p.price; }
  function tierName(id) {
    var arr = site.priceTiers || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return val(arr[i].name);
    return "";
  }
  function priceBlock(p) {
    if (p.price == null) return '<span class="price-ask">' + t("price_ask") + "</span>";
    return '<span class="price-main">' + money(p.price) + '</span>' +
      '<span class="price-unit">' + t("unit_piece") + "</span>";
  }

  // ==================== 整单阶梯 ====================
  function tierFor(qty) {
    var tiers = site.wholesaleTiers || [], out = { min: 0, off: 0, label: null };
    for (var i = 0; i < tiers.length; i++) if (qty >= tiers[i].min) out = tiers[i];
    return out;
  }
  function sumQty(rows) { return rows.reduce(function (s, r) { return s + r.qty; }, 0); }
  // 整单 MOQ 闸门：只按清单合计件数判定，单款数量不限；未达 200 件锁定所有下单/提交动作
  function moqState(rows) {
    var moq = site.moq || 200, tq = sumQty(rows);
    return { moq: moq, tq: tq, ok: tq >= moq, need: Math.max(0, moq - tq) };
  }
  function grandOf(rows) {
    var sub = rows.reduce(function (s, r) { return s + (r.base || 0) * r.qty; }, 0);
    var off = rows.length ? rows[0].off : 0;
    return ceilNum(sub * (1 - off));
  }
  function guardMOQ() {
    var st = moqState(cartRows());
    if (st.ok) return false;
    toast(t("moq_warn", { n: st.tq, d: st.need }));
    return true;
  }

  // ==================== 选品清单 ====================
  var CART_KEY = "xp-cart";
  function readCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (e) { return []; } }
  function writeCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} refreshBadge(); }
  function productBySku(sku) {
    for (var i = 0; i < data.products.length; i++) if (data.products[i].sku === sku) return data.products[i];
    return null;
  }
  function addToCart(sku, qty) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var c = readCart(), hit = null;
    for (var i = 0; i < c.length; i++) if (c[i].sku === sku) { hit = c[i]; break; }
    if (hit) hit.qty += qty; else c.push({ sku: sku, qty: qty });
    writeCart(c);
    toast(t("added_toast") + " · " + sku);
  }
  function changeQty(sku, qty) {
    qty = parseInt(qty, 10) || 0;
    var c = readCart();
    if (qty <= 0) c = c.filter(function (x) { return x.sku !== sku; });
    else c.forEach(function (x) { if (x.sku === sku) x.qty = qty; });
    writeCart(c);
    if (document.getElementById("cart-root")) renderCart();
  }
  function refreshBadge() {
    var n = readCart().reduce(function (s, x) { return s + x.qty; }, 0);
    document.querySelectorAll("[data-cart-badge]").forEach(function (el) { el.textContent = n ? " (" + n + ")" : ""; });
  }
  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast"; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add("out"); setTimeout(function () { el.remove(); }, 300); }, 1900);
  }

  // ==================== 头部 / 页脚 / 客服 ====================
  function headerHTML() {
    var nav = [
      ["products", "nav_products"], ["catalog", "nav_categories"],
      ["wholesale", "nav_wholesale"], ["about", "nav_about"],
      ["downloads", "nav_downloads"], ["contact", "nav_contact"]
    ];
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" href="' + withShare("./") + '">' +
        '<div class="brand-mark brand-mark-img"><img src="' + withShare(site.logo) + '" alt="' + esc(site.brand) + '"></div>' +
        '<div><div class="brand-name">' + esc(site.brand) + '</div>' +
        '<div class="brand-sub" data-i18n="brand_tag">' + esc(t("brand_tag")) + '</div></div></a>' +
      '<nav class="main-nav">' + nav.map(function (x) {
        return '<a href="' + withShare(x[0]) + '" data-i18n="' + x[1] + '">' + esc(t(x[1])) + '</a>';
      }).join("") + '</nav>' +
      '<div class="header-actions">' +
        '<div class="lang-switch"></div>' +
        '<span class="moq-chip">' + esc(t("moq_label")) + '</span>' +
        '<a class="btn btn-rfq btn-sm" href="' + withShare("rfq") + '" data-i18n="rfq">' + esc(t("rfq")) +
        '<span data-cart-badge></span></a>' +
        '<button type="button" class="mobile-toggle" aria-label="Menu">' + (window.icon ? window.icon("menu") : "☰") + '</button>' +
      '</div></div></header>';
  }
  function footerHTML() {
    return '<footer class="site-footer"><div class="container footer-grid">' +
      '<div><div class="footer-brand">' + esc(site.brand) + '</div><p data-i18n="footer_about">' + esc(t("footer_about")) + '</p>' +
      '<p class="footer-note" data-i18n="footer_note">' + esc(t("footer_note")) + '</p></div>' +
      '<div><h4>' + esc(t("nav_products")) + '</h4>' +
        '<a href="' + withShare("products") + '">' + esc(t("page_title")) + '</a>' +
        '<a href="' + withShare("catalog") + '">' + esc(t("cat_title2")) + '</a>' +
        '<a href="' + withShare("wholesale") + '">' + esc(t("wh_title")) + '</a>' +
        '<a href="' + withShare("downloads") + '">' + esc(t("dl_title")) + '</a></div>' +
      '<div><h4>' + esc(t("contact_title")) + '</h4>' +
        '<a href="' + waLink("") + '" target="_blank" rel="noopener">WhatsApp · ' + esc(site.whatsappDisplay) + '</a>' +
        '<span>WeChat · ' + esc(site.wechatDisplay) + '</span>' +
        '<a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a></div>' +
      '</div><div class="container footer-bottom">© 2026 ' + esc(site.brand) + ' · ' + esc(t("all_rights")) + '</div></footer>';
  }
  function waLink(text) { return "https://wa.me/" + site.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function chatWidgetHTML() {
    return '<div class="chat-widget"><button type="button" class="chat-fab" aria-label="Chat">' +
      (window.icon ? window.icon("chat") : "💬") + '</button><div class="chat-panel">' +
      '<div class="chat-head">' + esc(t("contact_title")) + '</div>' +
      '<a class="chat-opt" href="' + waLink("") + '" target="_blank" rel="noopener"><span class="chat-ico wa">W</span><span><b>WhatsApp</b><small>' + esc(site.whatsappDisplay) + '</small></span></a>' +
      (site.liveChatUrl ? '<a class="chat-opt" href="' + esc(site.liveChatUrl) + '" target="_blank" rel="noopener"><span class="chat-ico wc">微</span><span><b>' + esc(t("ch3_t")) + '</b><small>' + esc(t("ch3_d")) + '</small></span></a>' : "") +
      '<button type="button" class="chat-opt" data-copy-wechat="' + esc(site.wechatDisplay) + '"><span class="chat-ico wx">微</span><span><b>WeChat</b><small>' + esc(site.wechatDisplay) + '</small></span></button>' +
      '</div></div>';
  }
  function applyDynamicStats() {
    var total = data.products.length;
    var cats = data.categories.length;
    var fmt = function (n) {
      var s = String(n);
      return s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    };
    // 数字统计（中文站 / 三语均按本地习惯，数字统一用空格千分位）
    var elStyles = document.getElementById("stat-styles");
    if (elStyles) elStyles.textContent = fmt(total);
    var elCats = document.getElementById("stat-cats");
    if (elCats) elCats.textContent = fmt(cats);

    // 含数字的文案动态替换 {styles} / {cats} 占位符
    var fill = function (el) {
      if (!el) return;
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      var txt = t(key);
      txt = txt.split("{styles}").join(fmt(total)).split("{cats}").join(fmt(cats));
      el.textContent = txt;
    };
    fill(document.querySelector('[data-i18n="hero_eyebrow"]'));
    fill(document.querySelector('[data-i18n="cat_desc"]'));
    fill(document.querySelector('[data-i18n="page_desc"]'));
    fill(document.querySelector('[data-i18n="about_p1"]'));
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    var h = document.getElementById("app-header"); if (h) h.innerHTML = headerHTML();
    var f = document.getElementById("app-footer"); if (f) f.innerHTML = footerHTML();
    var c = document.getElementById("app-chat"); if (c) c.innerHTML = chatWidgetHTML();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n"), badge = el.querySelector("[data-cart-badge]");
      if (badge) { var txt = t(key), n = readCart().reduce(function (s, x) { return s + x.qty; }, 0); el.firstChild.nodeValue = txt; badge.textContent = n ? " (" + n + ")" : ""; }
      else el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    document.querySelectorAll(".lang-switch").forEach(function (wrap) {
      wrap.innerHTML = LANGS.map(function (l) {
        return '<button type="button" data-lang="' + l + '" class="lang-opt' + (l === lang ? " active" : "") + '" title="' + LANG_FULL[l] + '">' + LANG_LABEL[l] + '</button>';
      }).join("");
    });
    if (document.getElementById("category-grid")) renderCategories();
    if (document.getElementById("featured-grid")) renderFeatured();
    if (document.getElementById("hero-showcase")) renderHeroShowcase();
    if (document.getElementById("tier-filters")) renderTierFilters();
    if (document.getElementById("product-grid")) renderProductGrid(true);
    if (document.getElementById("detail-root")) renderDetail();
    if (document.getElementById("cart-root")) renderCart();
    if (document.getElementById("tier-table")) renderTierTable();
    if (document.getElementById("download-grid")) renderDownloads();
    if (document.getElementById("catalog-grid")) renderCatalog();
    refreshBadge();
    applyDynamicStats();
    injectFaqJsonLd();
  }
  function injectFaqJsonLd() {
    // FAQPage 结构化数据：利于 AI/大模型（GEO）与搜索引擎富媒体结果引用常见问题
    try {
      var qas = [];
      for (var i = 1; i <= 6; i++) {
        var q = t("faq_q" + i), a = t("faq_a" + i);
        if (q && q.indexOf("faq_q") === -1) qas.push({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } });
      }
      if (!qas.length) return;
      var old = document.getElementById("faq-jsonld");
      if (old) old.remove();
      var ld = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": qas };
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = "faq-jsonld";
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    } catch (e) {}
  }
  function setLang(next) {
    if (LANGS.indexOf(next) === -1) return;
    lang = next;
    try { localStorage.setItem("xp-lang", lang); } catch (e) {}
    try { if (params.has("lang")) { var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u.toString()); } } catch (e) {}
    applyI18n();
  }

  // ==================== 产品卡 ====================
  function productVisual(p) {
    var badge = p.badge ? '<span class="product-badge">' + esc(val(p.badge)) + "</span>" : "";
    var img = p.image ? '<img src="' + withShare(p.image) + '" alt="' + esc(val(p.name)) + '" loading="lazy">' :
      (window.icon ? window.icon("box") : "");
    return badge + img;
  }
  function productCard(p) {
    return '<article class="product-card">' +
      '<a class="product-visual" href="' + withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' + productVisual(p) + '</a>' +
      '<div class="product-body">' +
        '<div class="product-meta"><span class="product-sku">' + esc(p.model) + '</span>' +
        '<span class="product-tier">' + esc(tierName(p.tier)) + '</span></div>' +
        '<a class="product-name" href="' + withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' + esc(val(p.name)) + '</a>' +
        '<p class="product-desc">' + esc(val(p.desc).slice(0, 76)) + (val(p.desc).length > 76 ? "…" : "") + '</p>' +
        '<div class="product-price">' + priceBlock(p) + '</div>' +
        '<div class="rfq-add-row"><input type="number" min="1" value="1" class="rfq-qty" data-qty-for="' + esc(p.sku) + '" aria-label="' + esc(t("qty")) + '">' +
        '<button type="button" class="btn btn-rfq btn-sm" data-add-cart="' + esc(p.sku) + '">' + esc(t("add_to_list")) + '</button></div>' +
      '</div></article>';
  }

  // ==================== 首页 ====================
  function renderCategories() {
    var el = document.getElementById("category-grid");
    if (!el) return;
    el.innerHTML = data.categories.map(function (c) {
      return '<a class="category-card" href="' + withShare("products?cat=" + encodeURIComponent(c.id)) + '">' +
        '<div class="category-icon">' + (window.icon ? window.icon(c.icon) : "") + '</div>' +
        '<div><h3>' + esc(val(c.name)) + '</h3><p>' + esc(c.count) + " " + esc(t("result_prefix")) + '</p></div></a>';
    }).join("");
  }
  // 精选取样：每个品类都要有代表（featured 精品优先），并强制补入若干高端款，使低/中/高价格层次齐全
  function pickFeatured(targetCount, highCount) {
    highCount = highCount || 2;
    var byCat = {}, catOrder = [];
    data.products.forEach(function (p) {
      if (!byCat[p.category]) { byCat[p.category] = []; catOrder.push(p.category); }
      byCat[p.category].push(p);
    });
    var HIGH = { premium: 1, luxury: 1 };
    var seen = {}, picks = [];
    function push(p) {
      if (!p || seen[p.sku]) return false;
      seen[p.sku] = 1;
      picks.push(p);
      return true;
    }
    function best(list) {
      if (!list.length) return null;
      var feat = list.filter(function (p) { return p.featured; });
      return feat.length ? feat[0] : list[0];
    }
    // 第一轮：优先补入高端款（premium/luxury），保证结果里有高端可选
    var hi = data.products.filter(function (p) { return HIGH[p.tier]; });
    for (var i = 0; i < hi.length && picks.length < targetCount && highCount > 0; i++) {
      if (push(hi[i])) highCount--;
    }
    // 第二轮：每个品类各挑 1 款（featured 精品优先，覆盖全品类）
    catOrder.forEach(function (cat) {
      if (picks.length >= targetCount) return;
      push(best(byCat[cat]));
    });
    // 第三轮：补足剩余数量（featured 优先 → 其余）
    var feat = data.products.filter(function (p) { return p.featured && !seen[p.sku]; });
    var rest = data.products.filter(function (p) { return !seen[p.sku]; });
    for (var j = 0; j < feat.length && picks.length < targetCount; j++) push(feat[j]);
    for (var k = 0; k < rest.length && picks.length < targetCount; k++) push(rest[k]);
    return picks;
  }

  function renderFeatured() {
    var el = document.getElementById("featured-grid");
    if (!el) return;
    // 覆盖全部品类 + 补高端，展示 16 款（4 列网格正好 4 行）
    var picks = pickFeatured(Math.max(16, data.categories.length + 2), 2);
    if (!picks.length) picks = data.products.slice(0, 12);
    el.innerHTML = picks.slice(0, 16).map(productCard).join("");
  }

  // ==================== 首页 Hero · 左竖轴产品列表 + 右大图联动 ====================
  function renderHeroShowcase() {
    var el = document.getElementById("hero-showcase");
    if (!el) return;
    var picks = pickFeatured(8, 2);
    if (!picks.length) return;

    var t0 = site.wholesaleTiers && site.wholesaleTiers[0];
    var discount = (t0 && t0.off) ? "−" + Math.round(t0.off * 100) + "%" : "";

    // 右侧大图（默认第一张）
    var heroImgs = picks.map(function (p, i) {
      var img = p.image
        ? '<img src="' + withShare(p.image) + '" alt="' + esc(val(p.name)) + '" loading="' + (i === 0 ? "eager" : "lazy") + '">'
        : (window.icon ? window.icon("box") : "");
      return '<a class="hero-panel' + (i === 0 ? " active" : "") + '" data-panel="' + i + '" ' +
        'href="' + withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' +
        '<div class="hero-panel-img">' + img +
        (discount ? '<span class="hero-discount">' + discount + '</span>' : '') + '</div>' +
        '<div class="hero-panel-caption"><div class="hero-slide-name">' + esc(val(p.name)) + '</div>' +
        '<div class="hero-slide-price">' + (p.price != null ? money(p.price) : "") + '</div></div>' +
        '</a>';
    }).join("");

    // 左侧竖轴产品列表
    var list = picks.map(function (p, i) {
      var thumb = p.image
        ? '<img src="' + withShare(p.image) + '" alt="" loading="lazy">'
        : (window.icon ? window.icon("box") : "");
      return '<a class="hero-list-item' + (i === 0 ? " active" : "") + '" data-index="' + i + '" ' +
        'href="' + withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' +
        '<span class="hero-list-thumb">' + thumb + '</span>' +
        '<span class="hero-list-info"><span class="hero-list-name">' + esc(val(p.name)) + '</span>' +
        '<span class="hero-list-price">' + (p.price != null ? money(p.price) : "") + '</span></span>' +
        '</a>';
    }).join("");

    el.innerHTML =
      '<div class="hero-showcase-grid">' +
        '<div class="hero-list">' + list + '</div>' +
        '<div class="hero-panels">' + heroImgs + '</div>' +
      '</div>';

    startHeroShowcase(el, picks.length);
  }

  // 左侧列表 ↔ 右侧大图 联动控制器（hover 切换）
  function startHeroShowcase(root, total) {
    if (!total || total < 2) return;
    var idx = 0;
    var items = root.querySelectorAll(".hero-list-item");
    var panels = root.querySelectorAll(".hero-panel");
    function go(n) {
      idx = n;
      items.forEach(function (it, i) { it.classList.toggle("active", i === idx); });
      panels.forEach(function (pn, i) { pn.classList.toggle("active", i === idx); });
    }
    items.forEach(function (it, i) {
      it.addEventListener("mouseenter", function () { go(i); });
    });
  }

  // ==================== 产品列表（品类 + 价格档位）====================
  var PAGE_SIZE = 48, shown = PAGE_SIZE, list = [], sortMode = "default";
  function renderTierFilters() {
    var wrap = document.getElementById("tier-filters");
    if (!wrap) return;
    var cur = params.get("tier") || "";
    var items = [{ id: "", name: t("tier_all") }].concat((site.priceTiers || []).map(function (x) {
      return { id: x.id, name: val(x.name) };
    }));
    wrap.innerHTML = '<span class="tier-label">' + esc(t("tier_filter")) + '</span>' +
      items.map(function (x) {
        return '<button type="button" class="tier-btn' + (cur === x.id ? " active" : "") + '" data-tier="' + x.id + '">' + esc(x.name) + '</button>';
      }).join("") + '<span class="tier-tip">' + esc(t("tier_tip")) + '</span>';
  }
  function renderProductGrid(reset) {
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    if (reset) shown = PAGE_SIZE;
    var cat = params.get("cat"), tier = params.get("tier");
    var input = document.getElementById("search-input");
    var q = ((input && input.value) || "").trim().toLowerCase();
    list = data.products.filter(function (p) {
      if (cat && p.category !== cat) return false;
      if (tier && p.tier !== tier) return false;
      if (!q) return true;
      var hay = (p.sku + " " + p.model + " " + matAll(p) + " " + val(p.name) + " " + val(p.desc)).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (sortMode === "price_asc") list.sort(function (a, b) { return (a.price == null ? 1e9 : a.price) - (b.price == null ? 1e9 : b.price); });
    if (sortMode === "price_desc") list.sort(function (a, b) { return (b.price == null ? -1 : b.price) - (a.price == null ? -1 : a.price); });
    grid.innerHTML = list.length ? list.slice(0, shown).map(productCard).join("") : '<p class="empty-result">' + esc(t("empty_result")) + '</p>';
    var rc = document.getElementById("result-count");
    if (rc) rc.textContent = list.length + " " + t("result_prefix") + (tier ? " · " + tierName(tier) : "");
    var more = document.getElementById("load-more");
    if (more) { more.style.display = shown < list.length ? "block" : "none"; more.textContent = t("load_more") + " (" + Math.min(PAGE_SIZE, list.length - shown) + ")"; }
    document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-cat") === (cat || "")); });
  }
  function initFilters() {
    var wrap = document.getElementById("filters");
    if (wrap) {
      wrap.innerHTML = '<button class="filter-btn' + (params.get("cat") ? "" : " active") + '" data-cat="">' + esc(t("filter_all")) + "</button>" +
        data.categories.map(function (c) {
          return '<button class="filter-btn' + (params.get("cat") === c.id ? " active" : "") + '" data-cat="' + c.id + '">' + esc(val(c.name)) + "</button>";
        }).join("");
      wrap.addEventListener("click", function (e) {
        var b = e.target.closest(".filter-btn"); if (!b) return;
        var c = b.getAttribute("data-cat");
        location.href = withShare(c ? "products?cat=" + encodeURIComponent(c) : "products");
      });
    }
    var input = document.getElementById("search-input");
    if (input) input.addEventListener("input", function () { renderProductGrid(true); });
    var sort = document.getElementById("sort-select");
    if (sort) sort.addEventListener("change", function () { sortMode = sort.value; renderProductGrid(true); });
    var more = document.getElementById("load-more");
    if (more) more.addEventListener("click", function () { shown += PAGE_SIZE; renderProductGrid(false); });
  }

  // ==================== 产品详情 ====================
  function tierRows(p) {
    return (site.wholesaleTiers || []).map(function (tr, i) {
      var next = site.wholesaleTiers[i + 1];
      var qtyLabel = next ? tr.min + "–" + (next.min - 1) : tr.min + "+";
      var after = p.price == null ? null : ceilNum(p.price * (1 - tr.off));
      return '<tr class="tier-save"><td>' + qtyLabel + "</td><td>" +
        (after == null ? t("price_ask") : money(after)) + "</td><td>-" + Math.round(tr.off * 100) + "%</td></tr>";
    }).join("");
  }
  function renderDetail() {
    var root = document.getElementById("detail-root");
    if (!root) return;
    var p = productBySku(params.get("sku"));
    if (!p) { root.innerHTML = '<p>' + esc(t("not_found")) + "</p>"; return; }
    var related = data.products.filter(function (x) { return x.category === p.category && x.sku !== p.sku; }).slice(0, 4);
    var specRows = (p.specs || []).map(function (s, i) {
      return '<tr><td>' + (i === 0 ? esc(t("specs")) : "") + "</td><td>" + esc(val(s)) + "</td></tr>";
    }).join("");
    root.innerHTML =
      '<div class="detail-layout"><div>' +
        '<div class="detail-visual">' + productVisual(p) + '</div>' +
        '<div class="detail-thumb-hint">' + esc(t("condition_new")) + ' · ' + esc(t("logistics_inline")) + '</div>' +
      '</div><div>' +
        '<div class="breadcrumb"><a href="' + withShare("products?cat=" + encodeURIComponent(p.category)) + '">← ' + esc(t("back")) + '</a></div>' +
        '<div class="detail-sku">' + esc(t("model")) + ': ' + esc(p.model) + ' · <span class="detail-tier">' + esc(t("tier_tag")) + ': ' + esc(tierName(p.tier)) + '</span></div>' +
        '<h1 class="detail-title">' + esc(val(p.name)) + '</h1>' +
        '<div class="detail-price-box"><span class="detail-price-label">' + esc(t("price_label")) + '</span>' +
          '<div class="detail-price">' + priceBlock(p) + '</div>' +
          '<div class="detail-price-note">' + esc(t("price_incl")) + '</div></div>' +
        '<div class="logistics-inline">' + (window.icon ? window.icon("clock") : "") + '<span>' + esc(t("logistics_inline")) + '</span></div>' +
        '<div class="detail-section"><h3>' + esc(t("desc_title")) + '</h3><p>' + esc(val(p.desc)) + '</p></div>' +
        '<div class="spec-table"><table><tbody>' +
          '<tr><td>' + esc(t("condition_label")) + '</td><td>' + esc(t("condition_new")) + '</td></tr>' +
          '<tr><td>' + esc(t("model")) + '</td><td>' + esc(p.model) + '</td></tr>' +
          '<tr><td>' + esc(t("material")) + '</td><td>' + esc(matVal(p)) + '</td></tr>' +
          '<tr><td>' + esc(t("tier_tag")) + '</td><td>' + esc(tierName(p.tier)) + '</td></tr>' + specRows +
        '</tbody></table></div>' +
        '<div class="detail-section"><h3>' + esc(t("tier_title")) + '</h3>' +
          '<table class="tier-table"><thead><tr><th>' + esc(t("tier_qty")) + '</th><th>' + esc(t("tier_price")) + '</th><th>' + esc(t("tier_off")) + '</th></tr></thead>' +
          '<tbody>' + tierRows(p) + '</tbody></table><p class="tier-note">' + esc(t("tier_note")) + '</p></div>' +
        '<div class="detail-actions">' +
          '<div class="rfq-add-row rfq-add-row-detail"><input type="number" min="1" value="1" class="rfq-qty" data-qty-for="' + esc(p.sku) + '" aria-label="' + esc(t("qty")) + '">' +
          '<button type="button" class="btn btn-rfq" data-add-cart="' + esc(p.sku) + '">' + esc(t("add_to_list")) + '</button></div>' +
          '<p class="qty-hint">' + esc(t("qty_hint")) + '</p>' +
          '<a class="btn btn-outline btn-block" href="' + withShare("rfq") + '">' + esc(t("view_list")) + '<span data-cart-badge></span></a>' +
          '<div class="contact-channels"><a class="btn btn-whatsapp btn-block" target="_blank" rel="noopener" href="' + esc(waLink(inquiryText(p))) + '">' + esc(t("inquire_btn")) + '</a>' +
          '<button type="button" class="btn btn-wechat btn-block" data-copy-wechat="' + esc(site.wechatDisplay) + '">' + esc(t("inquire_btn2")) + ' · ' + esc(site.wechatDisplay) + '</button></div>' +
        '</div>' +
      '</div></div>' +
      (related.length ? '<div class="related-wrap"><div class="section-head"><h2>' + esc(t("related")) + '</h2></div><div class="product-grid">' + related.map(productCard).join("") + '</div></div>' : "");
    injectProductJsonLd(p);
  }
  function injectProductJsonLd(p) {
    // 注入 Product 结构化数据（schema.org），利于搜索引擎富媒体结果与 AI/大模型理解产品
    try {
      var price = priceOf(p);
      var url = new URL(location.href);
      var canonical = "https://www.jinto-jewelry.com" + url.pathname.replace(/\/$/, "") + "?sku=" + encodeURIComponent(p.sku);
      var ld = {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": canonical,
        "sku": p.sku,
        "mpn": p.model,
        "name": val(p.name),
        "description": val(p.desc),
        "image": new URL(p.image, "https://www.jinto-jewelry.com/").href,
        "brand": { "@type": "Brand", "name": p.brandEn || p.brand || site.brand },
        "category": subVal(p) || matVal(p),
        "material": matVal(p),
        "offers": {
          "@type": "Offer",
          "url": canonical,
          "priceCurrency": site.currency || "MZN",
          "price": price,
          "availability": "https://schema.org/InStock",
          "priceValidUntil": new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10)
        }
      };
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    } catch (e) {}
  }
  function inquiryText(p) {
    return "[" + p.model + "] " + val(p.name) + " · " + t("price_label") + ": " + money(priceOf(p)) + " — " + site.brand;
  }

  // ==================== 选品清单（整单统一折扣）====================
  function cartRows() {
    var rows = readCart().map(function (it) {
      var p = productBySku(it.sku);
      return { it: it, p: p, qty: it.qty, base: p ? priceOf(p) : null, off: 0 };
    }).filter(function (r) { return r.p; });
    var off = tierFor(sumQty(rows)).off;
    rows.forEach(function (r) { r.off = off; });
    return rows;
  }
  function escCsv(s) { return '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"'; }
  function exportCSV(rows) {
    var head = [t("col_sku"), t("col_product"), t("material"), t("tier_tag"), t("col_unit") + " (MT)", t("col_qty"), t("col_off"), t("col_subtotal")];
    var lines = [head.map(escCsv).join(",")];
    rows.forEach(function (r) {
      var sub = r.base == null ? null : ceilNum(r.base * r.qty * (1 - r.off));
      lines.push([r.p.model, val(r.p.name), matVal(r.p), tierName(r.p.tier),
        r.base == null ? t("price_ask") : r.base, r.qty,
        "-" + Math.round(r.off * 100) + "%", sub == null ? t("price_ask") : sub].map(escCsv).join(","));
    });
    var sub = rows.reduce(function (s, r) { return s + (r.base || 0) * r.qty; }, 0);
    var off = rows.length ? rows[0].off : 0;
    var grand = ceilNum(sub * (1 - off));
    lines.push([t("subtotal"), "", "", "", "", "", "", Math.round(sub)].map(escCsv).join(","));
    lines.push([t("discount"), "", "", "", "", "", "-" + Math.round(off * 100) + "%", Math.round(sub - grand)].map(escCsv).join(","));
    lines.push([t("grand_total"), "", "", "", "", "", "", grand].map(escCsv).join(","));
    lines.push([t("total_qty").replace("{n}", sumQty(rows)), "", "", "", "", "", "", ""].map(escCsv).join(","));
    return "\ufeff" + lines.join("\r\n");
  }
  function exportExcel(rows) {
    var head = [t("col_sku"), t("col_product"), t("material"), t("tier_tag"), t("col_unit") + " (MT)", t("col_qty"), t("col_off"), t("col_subtotal")];
    var trs = rows.map(function (r) {
      var sub = r.base == null ? null : ceilNum(r.base * r.qty * (1 - r.off));
      return "<tr>" + [r.p.model, val(r.p.name), matVal(r.p), tierName(r.p.tier),
        r.base == null ? t("price_ask") : r.base, r.qty,
        "-" + Math.round(r.off * 100) + "%", sub == null ? t("price_ask") : sub
      ].map(function (c) { return '<td>' + esc(c) + '</td>'; }).join("") + "</tr>";
    }).join("");
    var sub = rows.reduce(function (s, r) { return s + (r.base || 0) * r.qty; }, 0);
    var off = rows.length ? rows[0].off : 0;
    var grand = ceilNum(sub * (1 - off));
    var foot = '<tr><td colspan="7"><b>' + esc(t("subtotal")) + '</b></td><td><b>' + Math.round(sub) + '</b></td></tr>' +
      '<tr><td colspan="7"><b>' + esc(t("discount")) + ' (-' + Math.round(off * 100) + '%)</b></td><td><b>' + Math.round(sub - grand) + '</b></td></tr>' +
      '<tr><td colspan="7"><b>' + esc(t("grand_total")) + '</b></td><td><b>' + grand + '</b></td></tr>' +
      '<tr><td colspan="7"><b>' + esc(t("total_qty").replace("{n}", sumQty(rows))) + '</b></td><td></td></tr>';
    return '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8">' +
      '<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>' +
      '<x:Name>' + esc(t("rfq_page_title")) + '</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>' +
      '</x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body>' +
      '<table border="1"><thead><tr>' + head.map(function (h) { return '<th style="background:#DCE6F1">' + esc(h) + '</th>'; }).join("") +
      '</tr></thead><tbody>' + trs + foot + '</tbody></table></body></html>';
  }
  function download(blob, name) {
    var a = document.createElement("a"), url = URL.createObjectURL(blob);
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function renderCart() {
    var root = document.getElementById("cart-root");
    if (!root) return;
    var rows = cartRows();
    if (!rows.length) {
      root.innerHTML = '<div class="empty-cart"><div class="empty-icon">' + (window.icon ? window.icon("box") : "") + '</div>' +
        '<h3>' + esc(t("empty_cart")) + '</h3><p>' + esc(t("empty_cart_d")) + '</p>' +
        '<a class="btn btn-primary" href="' + withShare("products") + '">' + esc(t("browse_products")) + '</a></div>';
      return;
    }
    var body = rows.map(function (r) {
      var sub = r.base == null ? null : ceilNum(r.base * r.qty * (1 - r.off));
      return '<tr><td><code>' + esc(r.p.model) + '</code></td>' +
        '<td><div class="cart-name">' + esc(val(r.p.name)) + '</div><div class="cart-sub">' + esc(matVal(r.p)) + ' · ' + esc(tierName(r.p.tier)) + '</div></td>' +
        '<td>' + (r.base == null ? esc(t("price_ask")) : money(r.base)) + '</td>' +
        '<td><input type="number" min="1" class="cart-qty" data-cart-qty="' + esc(r.p.sku) + '" value="' + r.qty + '"></td>' +
        '<td>' + (r.off > 0 ? '<span class="off-badge">-' + Math.round(r.off * 100) + '%</span>' : "—") + '</td>' +
        '<td class="cart-subtotal"><b>' + (sub == null ? esc(t("price_ask")) : money(sub)) + '</b></td>' +
        '<td><button type="button" class="btn-remove" data-cart-remove="' + esc(r.p.sku) + '">' + esc(t("remove")) + '</button></td></tr>';
    }).join("");
    var tq = sumQty(rows), off = rows[0].off, st = moqState(rows);
    var locked = !st.ok;
    var sub = rows.reduce(function (s, r) { return s + (r.base || 0) * r.qty; }, 0);
    var grand = ceilNum(sub * (1 - off));
    var moqBox = locked
      ? '<div class="moq-warn">' + esc(t("moq_warn", { n: tq, d: st.need })) + '</div>' +
        '<div class="moq-lock-note">' + (window.icon ? window.icon("lock") : "") + '<span>' + esc(t("moq_lock")) + '</span></div>'
      : '<div class="moq-ok">' + esc(t("moq_ok", { n: tq, off: Math.round(off * 100) })) + '</div>';
    var lockAttr = locked ? ' disabled aria-disabled="true" title="' + esc(t("moq_lock")) + '"' : '';
    root.innerHTML = moqBox + '<div class="rfq-table-wrap"><table class="rfq-table"><thead><tr>' +
      [t("col_sku"), t("col_product"), t("col_unit"), t("col_qty"), t("col_off"), t("col_subtotal"), t("col_actions")]
        .map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") + '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="cart-summary"><h3>' + esc(t("summary")) + '</h3>' +
        '<div class="sum-row"><span>' + esc(t("total_items").replace("{n}", rows.length)) + ' / ' + esc(t("total_qty").replace("{n}", tq)) + '</span></div>' +
        '<div class="sum-row"><span>' + esc(t("subtotal")) + '</span><span>' + money(sub) + '</span></div>' +
        '<div class="sum-row sum-save"><span>' + esc(t("discount")) + ' (−' + Math.round(off * 100) + '%)</span><span>− ' + money(sub - grand) + '</span></div>' +
        '<div class="sum-row sum-total"><span>' + esc(t("grand_total")) + '</span><span>' + money(grand) + '</span></div>' +
        '<p class="export-note">' + esc(t("export_note")) + '</p>' +
        '<div class="export-actions">' +
          '<button type="button" class="btn btn-primary" id="exp-excel"' + lockAttr + '>' + esc(t("export_excel")) + '</button>' +
          '<button type="button" class="btn btn-outline" id="exp-csv"' + lockAttr + '>' + esc(t("export_csv")) + '</button>' +
          '<button type="button" class="btn btn-outline" id="exp-copy"' + lockAttr + '>' + esc(t("copy")) + '</button>' +
          '<button type="button" class="btn btn-text" id="exp-clear">' + esc(t("clear_cart")) + '</button>' +
        '</div>' +
        '<button type="button" class="btn btn-whatsapp btn-block" id="send-wa"' + lockAttr + '>' + esc(t("quote_now")) + ' · WhatsApp</button>' +
      '</div>';
    document.getElementById("exp-excel").onclick = function () {
      if (guardMOQ()) return;
      download(new Blob([exportExcel(cartRows())], { type: "application/vnd.ms-excel" }), "Jinto-Jewelry-Selection-" + lang + ".xls");
    };
    document.getElementById("exp-csv").onclick = function () {
      if (guardMOQ()) return;
      download(new Blob([exportCSV(cartRows())], { type: "text/csv;charset=utf-8" }), "Jinto-Jewelry-Selection-" + lang + ".csv");
    };
    document.getElementById("exp-copy").onclick = function () {
      if (guardMOQ()) return;
      var cur = cartRows(), g = grandOf(cur);
      var text = cur.map(function (r) { return "[" + r.p.model + "] " + val(r.p.name) + " × " + r.qty + " · " + money(r.base); }).join("\n");
      text += "\n" + t("grand_total") + ": " + money(g);
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast(t("copied")); });
      else toast(t("copied"));
    };
    document.getElementById("exp-clear").onclick = function () { writeCart([]); renderCart(); toast(t("cleared")); };
    document.getElementById("send-wa").onclick = function () {
      if (guardMOQ()) return;
      var cur = cartRows(), tq2 = sumQty(cur), g = grandOf(cur);
      var txt = cur.map(function (r) { return "[" + r.p.model + "] " + val(r.p.name) + " × " + r.qty; }).join("\n") +
        "\n" + t("total_qty").replace("{n}", tq2) + " · " + t("grand_total") + ": " + money(g);
      window.open(waLink(txt), "_blank", "noopener");
    };
  }

  // ==================== 批发政策 / 下载 / 目录 ====================
  function renderTierTable() {
    var el = document.getElementById("tier-table");
    if (!el) return;
    el.innerHTML = '<thead><tr><th>' + esc(t("tbl_qty")) + '</th><th>' + esc(t("tbl_off")) + '</th><th>' + esc(t("tbl_example")) + '</th></tr></thead><tbody>' +
      (site.wholesaleTiers || []).map(function (tr, i) {
        var next = site.wholesaleTiers[i + 1];
        var qtyLabel = next ? tr.min + "–" + (next.min - 1) : tr.min + "+";
        return '<tr><td>' + qtyLabel + '</td><td>-' + Math.round(tr.off * 100) + '%</td><td>' + money(100 * (1 - tr.off)) + '</td></tr>';
      }).join("") + '</tbody>';
  }
  function renderDownloads() {
    var el = document.getElementById("download-grid");
    if (!el) return;
    var all = [{ id: "", name: t("dl_all"), count: data.products.length }].concat(data.categories.map(function (c) {
      return { id: c.id, name: val(c.name), count: c.count };
    }));
    el.innerHTML = all.map(function (c) {
      return '<div class="dl-item"><div><span class="dl-type">CSV</span><b>' + esc(c.name) + '</b><small>' + esc(c.count) + ' ' + esc(t("result_prefix")) + '</small></div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-dl-cat="' + esc(c.id) + '">' + esc(t("export_csv")) + '</button></div>';
    }).join("");
  }
  function downloadPricelist(cat) {
    var rows = data.products.filter(function (p) { return !cat || p.category === cat; });
    var head = [t("col_sku"), t("col_product"), t("material"), t("nav_categories"), t("tier_tag"), t("col_unit") + " (MT)"];
    var lines = [head.map(escCsv).join(",")];
    rows.forEach(function (p) {
      lines.push([p.model, val(p.name), matVal(p), subVal(p), tierName(p.tier),
        p.price == null ? t("price_ask") : p.price].map(escCsv).join(","));
    });
    var name = cat || "all";
    download(new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }), "Jinto-Jewelry-Retail-Pricelist-" + name + "-" + lang + ".csv");
  }
  function renderCatalog() {
    var el = document.getElementById("catalog-grid");
    if (!el) return;
    el.innerHTML = data.categories.map(function (c) {
      var picks = data.products.filter(function (p) { return p.category === c.id; }).slice(0, 4);
      return '<section class="catalog-block"><div class="catalog-head"><h2>' + esc(val(c.name)) + '</h2>' +
        '<a href="' + withShare("products?cat=" + encodeURIComponent(c.id)) + '">' + esc(t("page_title")) + ' →</a></div>' +
        '<p class="catalog-desc">' + esc(val(c.desc)) + '</p><div class="product-grid">' + picks.map(productCard).join("") + '</div></section>';
    }).join("");
  }

  // ==================== 事件与初始化 ====================
  function init() {
    var mount = document.getElementById("app-header"); if (mount) mount.innerHTML = headerHTML();
    var foot = document.getElementById("app-footer"); if (foot) foot.innerHTML = footerHTML();
    var cw = document.getElementById("app-chat"); if (cw) cw.innerHTML = chatWidgetHTML();

    document.addEventListener("click", function (e) {
      var lb = e.target.closest("[data-lang]");
      if (lb) { setLang(lb.getAttribute("data-lang")); return; }
      var tb = e.target.closest("[data-tier]");
      if (tb) {
        var v = tb.getAttribute("data-tier");
        if (v) params.set("tier", v); else params.delete("tier");
        try { var u = new URL(location.href); if (v) u.searchParams.set("tier", v); else u.searchParams.delete("tier"); history.replaceState(null, "", u.toString()); } catch (err) {}
        renderTierFilters(); renderProductGrid(true); return;
      }
      var add = e.target.closest("[data-add-cart]");
      if (add) {
        var sku = add.getAttribute("data-add-cart");
        var inp = document.querySelector('[data-qty-for="' + sku + '"]');
        addToCart(sku, inp ? inp.value : 1); return;
      }
      var rm = e.target.closest("[data-cart-remove]");
      if (rm) { changeQty(rm.getAttribute("data-cart-remove"), 0); toast(t("removed")); return; }
      var cp = e.target.closest("[data-copy-wechat]");
      if (cp) {
        var w = cp.getAttribute("data-copy-wechat");
        if (navigator.clipboard) navigator.clipboard.writeText(w).then(function () { toast(t("copied") + " · " + w); });
        else toast(w);
        return;
      }
      var dl = e.target.closest("[data-dl-cat]");
      if (dl) { downloadPricelist(dl.getAttribute("data-dl-cat")); return; }
      var fab = e.target.closest(".chat-fab");
      if (fab) { fab.parentNode.classList.toggle("open"); return; }
      var mt = e.target.closest(".mobile-toggle");
      if (mt) { var nav = document.querySelector(".main-nav"); if (nav) nav.classList.toggle("open"); return; }
    });
    document.addEventListener("change", function (e) {
      var q = e.target.closest("[data-cart-qty]");
      if (q) changeQty(q.getAttribute("data-cart-qty"), q.value);
    });
    initFilters();
    applyI18n();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.XP = { t: t, val: val, money: money, tierFor: tierFor, tierName: tierName, setLang: setLang };
})();
