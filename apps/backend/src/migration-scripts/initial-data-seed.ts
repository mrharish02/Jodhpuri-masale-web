import { MedusaContainer } from "@medusajs/framework";
import { DEFAULT_REGION_STORE_POLICIES } from "../lib/region-store-policies";
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  batchVariantImagesWorkflow,
  createApiKeysWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductOptionsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  createStockLocationsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  createTaxRatesWorkflow,
} from "@medusajs/medusa/core-flows";

// Set ASSET_BASE_URL to your R2 public bucket URL in .env, for example:
// ASSET_BASE_URL=https://pub-xxxxxxxx.r2.dev
// The same object keys will continue working when you later switch to a custom domain.
const ASSET_BASE_URL = (process.env.ASSET_BASE_URL || "http://localhost:9000/static").replace(/\/$/, "");
const imageUrl = (filename: string) => `${ASSET_BASE_URL}/products/${filename}`;
const images = (...filenames: string[]) =>
  filenames.map((filename) => ({ url: imageUrl(filename) }));
const price = (amount: number) => ({ amount, currency_code: "inr" });

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer;
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  );
  const countries = ["in"];

  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: "Jodhpuri Masale Online Store",
          description: "Jodhpuri Masale India sales channel",
        },
      ],
    },
  });

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: "Jodhpuri Masale Storefront",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  });

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: { id: publishableApiKey.id, add: [defaultSalesChannel.id] },
  });

  await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "Jodhpuri Masale",
          supported_currencies: [{ currency_code: "inr", is_default: true }],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  });

  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "India",
          currency_code: "inr",
          countries,
          automatic_taxes: true,
          is_tax_inclusive: true,
          payment_providers: ["pp_system_default"],
          metadata: DEFAULT_REGION_STORE_POLICIES,
        },
      ],
    },
  });
  const region = regionResult[0];

  const { result: taxRegions } = await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  });

  await createTaxRatesWorkflow(container).run({
    input: [
      {
        tax_region_id: taxRegions[0].id,
        name: "GST 5%",
        code: "GST5",
        rate: 5,
        is_default: true,
      },
    ],
  });

  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "Jodhpuri Masale Warehouse",
          address: {
            city: "Jodhpur",
            country_code: "IN",
            address_1: "4/108 KK Colony, Basni, Jodhpur, Rajasthan, 342005",
          },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
  });

  const { data: shippingProfileResult } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  });
  const shippingProfile = shippingProfileResult[0];
  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "India delivery",
    type: "shipping",
    service_zones: [
      {
        name: "India",
        geo_zones: [{ country_code: "in", type: "country" }],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
  });

  
  const shippingRules = [
    { attribute: "enabled_in_store", value: "true", operator: "eq" as const },
    { attribute: "is_return", value: "false", operator: "eq" as const },
  ];

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard Delivery",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard Delivery",
          description: "Free above ₹499, otherwise ₹50.",
          code: "standard",
        },
        prices: [
          {
            region_id: region.id,
            amount: 50,
          },
          {
            region_id: region.id,
            amount: 0,
            rules: [
              {
                attribute: "item_total",
                operator: "gt",
                value: 499,
              },
            ],
          },
        ],
        rules: shippingRules,
      },
    ],
  });


  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: { id: stockLocation.id, add: [defaultSalesChannel.id] },
  });

  // Exactly three storefront categories. Combo products are assigned to every
  // spice category represented in that combo.
  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        { name: "Chilli Powder", is_active: true },
        { name: "Coriander Powder", is_active: true },
        { name: "Turmeric Powder", is_active: true },
      ],
    },
  });

  const category = (name: string) => {
    const found = categoryResult.find((item) => item.name === name);
    if (!found) throw new Error(`Product category not created: ${name}`);
    return found.id;
  };

  // Weight is used only by the three powder products and Kuti Chilli.
  const { result: productOptionsResult } = await createProductOptionsWorkflow(
    container
  ).run({
    input: {
      product_options: [
        {
          title: "Weight",
          values: ["100g", "200g", "500g", "1kg"],
        },
        {
          // Combos have one fixed purchasable pack and no weight selector.
          title: "Pack",
          values: ["Standard"],
        },
      ],
    },
  });

  const weightOption = productOptionsResult.find(
    (option) => option.title === "Weight"
  )!;
  const packOption = productOptionsResult.find(
    (option) => option.title === "Pack"
  )!;

  const weightVariant = (
    title: string,
    sku: string,
    weight: string,
    amount: number,
    frontImage: string
  ) => ({
    title,
    sku,
    options: { Weight: weight },
    prices: [price(amount)],
    // Variant thumbnail is the correct weight-specific front image.
    thumbnail: imageUrl(frontImage),
    manage_inventory: false,
  });

  const fixedComboVariant = (title: string, sku: string, amount: number) => ({
    title,
    sku,
    options: { Pack: "Combo" },
    prices: [price(amount)],
    manage_inventory: false,
  });

  const channel = [{ id: defaultSalesChannel.id }];

  // Product image order: 500g front first (the default), then the other
  // weight fronts, then the shared gallery images. Each front image is linked
  // only to its matching variant below; shared images remain common to all.
  const powderImages = (prefix: string, shared: string[]) =>
    images(
      `${prefix}-500g.webp`,
      `${prefix}-100g.webp`,
      `${prefix}-200g.webp`,
      `${prefix}-1kg.webp`,
      ...shared
    );

  const productsToCreate = [
    {
      title: "Jodhpuri Masale Chilli Powder",
      description:
        "A fiery, vibrant spice that brings bold heat and rich color to any dish.",
      handle: "chilli-powder",
      category_ids: [category("Chilli Powder")],
      weight: 500,
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: powderImages("jodhpuri-chilli-powder", [
        "jodhpuri-chilli-powder-500g-packaging-details.webp",
        "jodhpuri-chilli-powder-campaign-01.webp",
        "jodhpuri-chilli-powder-campaign-02.webp",
        "jodhpuri-chilli-powder-campaign-03.webp",
        "jodhpuri-chilli-powder-campaign-04.webp",
        "jodhpuri-chilli-powder-ingredients.webp",
        "jodhpuri-chilli-powder-nutritional-information.webp",
        "jodhpuri-chilli-powder-quality-assurance.webp",
      ]),
      options: [{ id: weightOption.id }],
      // 500g is deliberately first so it is the default selected variant.
      variants: [
        weightVariant("Chilli Powder 500g", "CHILLI-POWDER-500G", "500g", 400, "jodhpuri-chilli-powder-500g.webp"),
        weightVariant("Chilli Powder 100g", "CHILLI-POWDER-100G", "100g", 80, "jodhpuri-chilli-powder-100g.webp"),
        weightVariant("Chilli Powder 200g", "CHILLI-POWDER-200G", "200g", 160, "jodhpuri-chilli-powder-200g.webp"),
        weightVariant("Chilli Powder 1kg", "CHILLI-POWDER-1KG", "1kg", 800, "jodhpuri-chilli-powder-1kg.webp"),
      ],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Coriander Powder",
      description:
        "A mild, aromatic staple with a sweet, earthy, citrusy character.",
      handle: "coriander-powder",
      category_ids: [category("Coriander Powder")],
      weight: 500,
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: powderImages("jodhpuri-coriander-powder", [
        "jodhpuri-coriander-powder-500g-packaging-details.webp",
        "jodhpuri-coriander-powder-campaign-01.webp",
        "jodhpuri-coriander-powder-campaign-02.webp",
        "jodhpuri-coriander-powder-campaign-03.webp",
        "jodhpuri-coriander-powder-campaign-04.webp",
        "jodhpuri-coriander-powder-ingredients.webp",
        "jodhpuri-coriander-powder-nutritional-information.webp",
        "jodhpuri-coriander-powder-quality-assurance.webp",
      ]),
      options: [{ id: weightOption.id }],
      variants: [
        weightVariant("Coriander Powder 500g", "CORIANDER-POWDER-500G", "500g", 350, "jodhpuri-coriander-powder-500g.webp"),
        weightVariant("Coriander Powder 100g", "CORIANDER-POWDER-100G", "100g", 70, "jodhpuri-coriander-powder-100g.webp"),
        weightVariant("Coriander Powder 200g", "CORIANDER-POWDER-200G", "200g", 140, "jodhpuri-coriander-powder-200g.webp"),
        weightVariant("Coriander Powder 1kg", "CORIANDER-POWDER-1KG", "1kg", 700, "jodhpuri-coriander-powder-1kg.webp"),
      ],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Turmeric Powder",
      description:
        "Golden, earthy turmeric with a warm flavor and brilliant yellow hue.",
      handle: "turmeric-powder",
      category_ids: [category("Turmeric Powder")],
      weight: 500,
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: powderImages("jodhpuri-turmeric-powder", [
        "jodhpuri-turmeric-powder-500g-packaging-details.webp",
        "jodhpuri-turmeric-powder-campaign-01.webp",
        "jodhpuri-turmeric-powder-campaign-02.webp",
        "jodhpuri-turmeric-powder-campaign-03.webp",
        "jodhpuri-turmeric-powder-campaign-04.webp",
        "jodhpuri-turmeric-powder-ingredients.webp",
        "jodhpuri-turmeric-powder-nutritional-information.webp",
        "jodhpuri-turmeric-powder-quality-assurance.webp",
      ]),
      options: [{ id: weightOption.id }],
      variants: [
        weightVariant("Turmeric Powder 500g", "TURMERIC-POWDER-500G", "500g", 350, "jodhpuri-turmeric-powder-500g.webp"),
        weightVariant("Turmeric Powder 100g", "TURMERIC-POWDER-100G", "100g", 70, "jodhpuri-turmeric-powder-100g.webp"),
        weightVariant("Turmeric Powder 200g", "TURMERIC-POWDER-200G", "200g", 140, "jodhpuri-turmeric-powder-200g.webp"),
        weightVariant("Turmeric Powder 1kg", "TURMERIC-POWDER-1KG", "1kg", 700, "jodhpuri-turmeric-powder-1kg.webp"),
      ],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Kuti Chilli",
      handle: "kuti-chilli",
      category_ids: [category("Chilli Powder")],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-kuti-chilli-500g.webp",
        "jodhpuri-kuti-chilli-campaign-01.webp",
        "jodhpuri-kuti-chilli-campaign-02.webp",
        "jodhpuri-kuti-chilli-campaign-03.webp",
        "jodhpuri-kuti-chilli-campaign-04.webp",
        "jodhpuri-kuti-chilli-ingredients.webp"
      ),
      options: [{ id: weightOption.id }],
      variants: [
        weightVariant("Kuti Chilli 500g", "KUTI-CHILLI-500G", "500g", 400, "jodhpuri-kuti-chilli-500g.webp"),
      ],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Chilli and Coriander Combo",
      handle: "chilli-coriander-combo",
      category_ids: [category("Chilli Powder"), category("Coriander Powder")],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-chilli-coriander-combo-500g-x-2.webp",
        "jodhpuri-chilli-powder-campaign-01.webp",
        "jodhpuri-chilli-powder-campaign-02.webp",
        "jodhpuri-coriander-powder-campaign-01.webp",
        "jodhpuri-coriander-powder-campaign-02.webp",
        "jodhpuri-chilli-coriander-combo-ingredients.webp",
        "jodhpuri-chilli-powder-nutritional-information.webp",
        "jodhpuri-coriander-powder-nutritional-information.webp",
      ),
      options: [{ id: packOption.id }],
      variants: [fixedComboVariant("Chilli and Coriander Combo", "CHILLI-CORIANDER-COMBO-500G-X2", 750)],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Chilli and Turmeric Combo",
      handle: "chilli-turmeric-combo",
      category_ids: [category("Chilli Powder"), category("Turmeric Powder")],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-chilli-turmeric-combo-chilliturmeric500x2-png.webp",
        "jodhpuri-chilli-powder-campaign-01.webp",
        "jodhpuri-chilli-powder-campaign-02.webp",
        "jodhpuri-turmeric-powder-campaign-01.webp",
        "jodhpuri-turmeric-powder-campaign-02.webp",
        "jodhpuri-chilli-turmeric-combo-ingredients.webp",
        "jodhpuri-chilli-powder-nutritional-information.webp",
        "jodhpuri-turmeric-powder-nutritional-information.webp",
      ),
      options: [{ id: packOption.id }],
      variants: [fixedComboVariant("Chilli and Turmeric Combo", "CHILLI-TURMERIC-COMBO-500G-X2", 750)],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Turmeric and Coriander Combo",
      handle: "turmeric-coriander-combo",
      category_ids: [category("Turmeric Powder"), category("Coriander Powder")],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-turmeric-coriander-combo-turmericcoriander500x2.webp",
        "jodhpuri-turmeric-powder-campaign-01.webp",
        "jodhpuri-turmeric-powder-campaign-02.webp",
        "jodhpuri-coriander-powder-campaign-01.webp",
        "jodhpuri-coriander-powder-campaign-02.webp",
        "jodhpuri-turmeric-coriander-combo-ingredients.webp",
        "jodhpuri-turmeric-powder-nutritional-information.webp",
        "jodhpuri-coriander-powder-nutritional-information.webp",
      ),
      options: [{ id: packOption.id }],
      variants: [fixedComboVariant("Turmeric and Coriander Combo", "TURMERIC-CORIANDER-COMBO-500G-X2", 700)],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Three-Spice Combo",
      handle: "three-spice-masala-combo",
      category_ids: [
        category("Chilli Powder"),
        category("Coriander Powder"),
        category("Turmeric Powder"),
      ],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-three-spice-masala-combo-chilliturmericcoriander200x3.webp",
        "jodhpuri-chilli-powder-campaign-01.webp",
        "jodhpuri-chilli-powder-campaign-02.webp",
        "jodhpuri-coriander-powder-campaign-01.webp",
        "jodhpuri-coriander-powder-campaign-02.webp",
        "jodhpuri-turmeric-powder-campaign-01.webp",
        "jodhpuri-turmeric-powder-campaign-02.webp",
        "jodhpuri-three-spice-masala-combo-ingredients.webp",
        "jodhpuri-chilli-powder-nutritional-information.webp",
        "jodhpuri-coriander-powder-nutritional-information.webp",
        "jodhpuri-turmeric-powder-nutritional-information.webp",
      ),
      options: [{ id: packOption.id }],
      variants: [fixedComboVariant("Three-Spice Masala Combo", "THREE-SPICE-COMBO-200G-X3", 440)],
      sales_channels: channel,
    },
    {
      title: "Jodhpuri Masale Three-Spice Combo 500g Each",
      description:
        "A complete spice combo featuring 500g each of Jodhpuri Chilli Powder, Coriander Powder, and Turmeric Powder. Three essential spices for your everyday cooking.",
      handle: "three-spice-masala-combo-500g",
      category_ids: [
        category("Chilli Powder"),
        category("Coriander Powder"),
        category("Turmeric Powder"),
      ],
      status: ProductStatus.PUBLISHED,
      shipping_profile_id: shippingProfile.id,
      images: images(
        "jodhpuri-three-spice-masala-combo-chilliturmericcoriander200x3.webp",
        "jodhpuri-chilli-powder-campaign-01.webp",
        "jodhpuri-chilli-powder-campaign-02.webp",
        "jodhpuri-coriander-powder-campaign-01.webp",
        "jodhpuri-coriander-powder-campaign-02.webp",
        "jodhpuri-turmeric-powder-campaign-01.webp",
        "jodhpuri-turmeric-powder-campaign-02.webp",
        "jodhpuri-three-spice-masala-combo-ingredients.webp",
        "jodhpuri-chilli-powder-nutritional-information.webp",
        "jodhpuri-coriander-powder-nutritional-information.webp",
        "jodhpuri-turmeric-powder-nutritional-information.webp",
      ),
      options: [{ id: packOption.id }],
      variants: [
        fixedComboVariant(
          "Three-Spice Masala Combo 500g Each",
          "THREE-SPICE-COMBO-500G-X3",
          1100
        ),
      ],
      sales_channels: channel,
    },
  ];

  const { result: createdProducts } = await createProductsWorkflow(container).run({
    input: { products: productsToCreate },
  });

  // Associate each weight-specific front image with only its matching variant.
  // The other gallery images are intentionally left unassociated, so Medusa
  // returns them for every variant. Requires Medusa v2.11.2+.
  const { data: productsWithMedia } = await query.graph({
    entity: "product",
    fields: ["id", "handle", "images.id", "images.url", "variants.id", "variants.title"],
    filters: { id: createdProducts.map((product) => product.id) },
  });

  const variantFrontImages: Record<string, Record<string, string>> = {
    "chilli-powder": {
      "Chilli Powder 500g": "jodhpuri-chilli-powder-500g.webp",
      "Chilli Powder 100g": "jodhpuri-chilli-powder-100g.webp",
      "Chilli Powder 200g": "jodhpuri-chilli-powder-200g.webp",
      "Chilli Powder 1kg": "jodhpuri-chilli-powder-1kg.webp",
    },
    "coriander-powder": {
      "Coriander Powder 500g": "jodhpuri-coriander-powder-500g.webp",
      "Coriander Powder 100g": "jodhpuri-coriander-powder-100g.webp",
      "Coriander Powder 200g": "jodhpuri-coriander-powder-200g.webp",
      "Coriander Powder 1kg": "jodhpuri-coriander-powder-1kg.webp",
    },
    "turmeric-powder": {
      "Turmeric Powder 500g": "jodhpuri-turmeric-powder-500g.webp",
      "Turmeric Powder 100g": "jodhpuri-turmeric-powder-100g.webp",
      "Turmeric Powder 200g": "jodhpuri-turmeric-powder-200g.webp",
      "Turmeric Powder 1kg": "jodhpuri-turmeric-powder-1kg.webp",
    },
    "kuti-chilli": {
      "Kuti Chilli 500g": "jodhpuri-kuti-chilli-500g.webp",
    },
  };

  for (const product of productsWithMedia) {
    const frontImages = variantFrontImages[product.handle];
    if (!frontImages) continue; // Combos use one fixed pack image, not weight media.

    for (const variant of product.variants || []) {
      const filename = frontImages[variant.title];
      if (!filename) continue;

      const frontImage = product.images.find(
        (image) => image.url === imageUrl(filename)
      );
      if (!frontImage) {
        throw new Error(`Could not find product image ${filename} for ${variant.title}`);
      }

      await batchVariantImagesWorkflow(container).run({
        input: {
          variant_id: variant.id,
          add: [frontImage.id],
        },
      });
    }
  }

  // const { data: inventoryItems } = await query.graph({
  //   entity: "inventory_item",
  //   fields: ["id"],
  // });
  // await createInventoryLevelsWorkflow(container).run({
  //   input: {
  //     inventory_levels: inventoryItems.map((item) => ({
  //       location_id: stockLocation.id,
  //       stocked_quantity: 1000,
  //       inventory_item_id: item.id,
  //     })),
  //   },
  // });

  logger.info("Jodhpuri Masale India seed completed.");
}
