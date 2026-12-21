import type { Step } from "./ShopWalkthrough";

import catalog from "@/assets/work/shop/walkthrough/catalog-desktop.webp";
import catalogMobile from "@/assets/work/shop/walkthrough/catalog-mobile.webp";
import product from "@/assets/work/shop/walkthrough/product-desktop.webp";
import productMobile from "@/assets/work/shop/walkthrough/product-mobile.webp";
import cart from "@/assets/work/shop/walkthrough/cart-desktop.webp";
import checkout from "@/assets/work/shop/walkthrough/checkout-desktop.webp";
import orders from "@/assets/work/shop/walkthrough/orders-desktop.webp";
import adminDash from "@/assets/work/shop/walkthrough/admin-dashboard-desktop.webp";
import dark from "@/assets/work/shop/catalog-desktop-dark.webp";
import adminOrders from "@/assets/work/shop/walkthrough/admin-orders-desktop.webp";

/**
 * Screens captured on 18 December 2026 from an isolated local copy of the
 * shop, on demo data, with no payment provider configured.
 */
export const shopSteps: Step[] = [
  {
    name: "Catalogue",
    title: "Catalogue · five demo products",
    body: "A featured product, search, sorting and categories, with live stock counts.",
    desktop: { src: catalog, alt: "Tech Shop catalogue with a featured Bluetooth speaker, search and categories" },
    mobile: { src: catalogMobile, alt: "Tech Shop catalogue on a phone" },
  },
  {
    name: "Product",
    title: "Product page",
    body: "Images, price and stock for one item. A quantity can never exceed what is in stock.",
    desktop: { src: product, alt: "Product page for wireless over-ear headphones, ₦35,000, with add-to-cart" },
    mobile: { src: productMobile, alt: "The same product page on a phone" },
  },
  {
    name: "Cart",
    title: "Cart and delivery details",
    body: "Two demo items and a demo address. Totals are recalculated on the server, and checkout needs a verified email.",
    desktop: { src: cart, alt: "Cart with headphones and a speaker, ₦57,000, a filled demo delivery form and a pay button" },
  },
  {
    name: "Checkout handover",
    title: "The order, held while payment is pending",
    body: "Checkout created the order and reserved its stock for 30 minutes. Normally the next screen is Paystack’s; with no payment provider in this demo, the shop shows the order’s own page instead. Nothing was paid.",
    desktop: { src: checkout, alt: "Order page titled Complete your payment, with a 30-minute reservation countdown and the order lines" },
  },
  {
    name: "Order history",
    title: "Purchase history",
    body: "Both demo orders are still awaiting payment, each with a way back to pay.",
    desktop: { src: orders, alt: "Purchase history with two orders awaiting payment" },
  },
  {
    name: "Admin",
    title: "Admin dashboard and orders",
    body: "Stock, revenue and transactions, all zero here because no order was paid. Only paid orders can be fulfilled; cancelling a paid order refunds it automatically.",
    desktop: { src: adminDash, alt: "Admin dashboard with stock statistics, revenue ₦0, and the add-item form" },
  },
  {
    name: "Admin orders",
    title: "Orders, as the admin sees them",
    body: "Each order with its status, its lines and where it is going, filterable by state.",
    desktop: { src: adminOrders, alt: "Admin orders list with two pending demo orders and their delivery details" },
  },
  {
    name: "Dark mode",
    title: "The catalogue in dark mode",
    body: "The shop has a dark theme of its own, across the same screens.",
    desktop: { src: dark, alt: "Tech Shop catalogue in its dark theme" },
  },
];
