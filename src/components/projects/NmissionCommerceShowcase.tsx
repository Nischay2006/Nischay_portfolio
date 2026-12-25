"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  Users,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { cn } from "@/lib/utils";

interface NmissionCommerceShowcaseProps {
  project: Project;
}

const sizes = ["S", "M", "L", "XL"] as const;

type DossierTab = "architecture" | "problem";

interface CartItem {
  id: string;
  name: string;
  size: string;
  qty: number;
}

export function NmissionCommerceShowcase({
  project,
}: NmissionCommerceShowcaseProps) {
  const { caseStudy } = project;
  const [view, setView] = useState<"product" | "cart" | "checkout">("product");
  const [dossierTab, setDossierTab] = useState<DossierTab>("architecture");
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [productQty, setProductQty] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([
    { id: "nm-hoodie", name: "NMISSION Heavyweight Hoodie", size: "L", qty: 1 },
  ]);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<"Card" | "UPI" | "COD">("UPI");

  const addToCart = () => {
    setCart((prev) => {
      const existing = prev.find(
        (c) => c.id === "nm-hoodie" && c.size === selectedSize
      );
      if (existing) {
        return prev.map((c) =>
          c.id === "nm-hoodie" && c.size === selectedSize
            ? { ...c, qty: c.qty + productQty }
            : c
        );
      }
      return [
        ...prev,
        { id: "nm-hoodie", name: "NMISSION Heavyweight Hoodie", size: selectedSize, qty: productQty },
      ];
    });
    setView("cart");
  };

  const updateCartQty = (id: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === id && c.size === size ? { ...c, qty: c.qty + delta } : c
        )
        .filter((c) => c.qty > 0)
    );
  };

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="space-y-7">
      {/* Interactive Storefront Showcase */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#05070A] px-5 py-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white">
            <ShoppingBag className="h-4 w-4 text-sky-300" />
            NMISSION Storefront &amp; Checkout Flow
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Illustrative Simulation · localStorage ID: guest_nm_042
          </span>
        </div>

        <div className="flex flex-wrap border-b border-white/10 bg-[#06090D] px-3 font-mono text-xs">
          <button
            type="button"
            onClick={() => setView("product")}
            className={cn(
              "relative px-4 py-2.5 font-medium transition-colors",
              view === "product" ? "text-white" : "text-slate-400 hover:text-slate-200"
            )}
          >
            01. Product Detail
            {view === "product" && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300" />}
          </button>
          <button
            type="button"
            onClick={() => setView("cart")}
            className={cn(
              "relative px-4 py-2.5 font-medium transition-colors",
              view === "cart" ? "text-white" : "text-slate-400 hover:text-slate-200"
            )}
          >
            02. Frosted Cart ({totalCount})
            {view === "cart" && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setCheckoutStep(1);
              setView("checkout");
            }}
            className={cn(
              "relative px-4 py-2.5 font-medium transition-colors",
              view === "checkout" ? "text-white" : "text-slate-400 hover:text-slate-200"
            )}
          >
            03. Multi-Step Checkout
            {view === "checkout" && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300" />}
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {view === "product" && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col justify-between border border-white/10 bg-[#030406] p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                      Streetwear Capsule · Lookbook Specimen
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                      NMISSION Heavyweight Hoodie
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Dynamic Vanilla JS product detail page supporting size &amp; quantity selection persisted into localStorage cart state.
                    </p>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-slate-500">
                        Size Selection
                      </p>
                      <div className="mt-1.5 flex gap-2">
                        {sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSelectedSize(s)}
                            className={cn(
                              "h-8 w-10 border font-mono text-xs font-bold transition-colors",
                              selectedSize === s
                                ? "border-sky-300 bg-sky-400/15 text-white"
                                : "border-white/10 text-slate-400 hover:text-white"
                            )}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-2.5 border border-white/15 px-3 py-1.5 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() => setProductQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="text-slate-300 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center font-bold text-white">{productQty}</span>
                        <button
                          type="button"
                          onClick={() => setProductQty((q) => q + 1)}
                          aria-label="Increase quantity"
                          className="text-slate-300 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={addToCart}
                        className="flex-1 bg-[#F4F6FB] px-4 py-2 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                      >
                        Add to Frosted Cart
                      </button>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-white/[0.08] border border-white/10 bg-[#030406]">
                  <div className="p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase text-sky-300">
                      REST Backend Integration
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 p-3.5 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>ES6+ Vanilla JS + frosted-glass cart state persisted in localStorage</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3.5 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>User signup/login routes via Node.js &amp; Express.js</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3.5 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>fetch() submits checkout data to POST /api/orders → MongoDB via Mongoose ODM</span>
                  </div>
                </div>
              </div>
            )}

            {view === "cart" && (
              <div className="space-y-4 border border-white/15 bg-white/[0.03] p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <h4 className="font-display text-sm font-semibold text-white sm:text-base">
                    Frosted-Glass Cart Drawer
                  </h4>
                  <span className="font-mono text-xs text-sky-300">
                    {totalCount} item(s) · localStorage persisted
                  </span>
                </div>

                {cart.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-400">
                    Cart cleared. Add an item from Product Detail to simulate checkout again.
                  </p>
                ) : (
                  <div className="divide-y divide-white/[0.08]">
                    {cart.map((item) => (
                      <div
                        key={`${item.id}-${item.size}`}
                        className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-white">{item.name}</p>
                          <p className="font-mono text-[10px] text-slate-400">Size: {item.size}</p>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.size, -1)}
                            className="border border-white/15 p-1 text-slate-300 hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-bold text-white">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.size, 1)}
                            className="border border-white/15 p-1 text-slate-300 hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.size, -item.qty)}
                            aria-label="Remove item"
                            className="border border-rose-500/30 p-1 text-rose-300 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setCheckoutStep(1);
                          setView("checkout");
                        }}
                        className="w-full bg-[#F4F6FB] py-2 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                      >
                        Open Single-Page Checkout Modal →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {view === "checkout" && (
              <div className="border border-white/10 bg-[#030406] p-5">
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-xs">
                  <span className="font-bold text-white">Single-Page Checkout Modal</span>
                  <span className="text-sky-300">Step {checkoutStep} / 3</span>
                </div>

                {checkoutStep === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <Truck className="h-4 w-4 text-sky-300" />
                      <span>Step 1 — Shipping Address Collection</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Collects shipping details seamlessly inside a single-page modal overlay without navigating away from the cart.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(2)}
                      className="bg-[#F4F6FB] px-4 py-2 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                    >
                      Continue to Payment Method →
                    </button>
                  </div>
                )}

                {checkoutStep === 2 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <CreditCard className="h-4 w-4 text-sky-300" />
                      <span>Step 2 — Payment Selection</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["UPI", "Card", "COD"] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={cn(
                            "border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors",
                            paymentMethod === method
                              ? "border-sky-300 bg-sky-400/15 text-white"
                              : "border-white/10 text-slate-400"
                          )}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCart([]);
                        setCheckoutStep(3);
                      }}
                      className="bg-[#F4F6FB] px-4 py-2 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                    >
                      Dispatch POST /api/orders →
                    </button>
                  </div>
                )}

                {checkoutStep === 3 && (
                  <div className="border border-emerald-400/35 bg-emerald-500/10 p-4 text-xs">
                    <p className="font-mono font-bold text-emerald-300">
                      POST /api/orders Flow Complete ({paymentMethod})
                    </p>
                    <p className="mt-1 text-slate-200">
                      Express server validates payload, writes permanent order document to MongoDB via Mongoose ODM, and clears local cart state.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Tabbed Architecture & Security Dossier */}
      <div className="border border-white/10 bg-[#090C12]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#05070A] px-4">
          <div className="flex flex-wrap font-mono text-[11px]">
            {(
              [
                { id: "architecture", label: "01. Stack Architecture" },
                { id: "problem", label: "02. Problem & Overview" },
              ] as const
            ).map((tab) => {
              const active = dossierTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDossierTab(tab.id)}
                  className={cn(
                    "relative px-4 py-3 font-medium transition-colors",
                    active ? "text-white" : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {tab.label}
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-300" />
                  )}
                </button>
              );
            })}
          </div>

          {caseStudy.teamMembers && (
            <span className="inline-flex items-center gap-1.5 py-2 font-mono text-[10px] text-slate-400">
              <Users className="h-3 w-3 text-sky-300" />
              {caseStudy.teamMembers.join(" · ")}
            </span>
          )}
        </div>

        {dossierTab === "architecture" && caseStudy.architectureLayers && (
          <ArchitectureDiagram
            layers={caseStudy.architectureLayers}
            accent="blue"
            title="Vanilla JS Client · Node/Express REST API · MongoDB/Mongoose ODM"
          />
        )}

        {dossierTab === "problem" && (
          <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Problem Statement
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {caseStudy.problemStatement}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                Full-Stack Architecture Overview
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {caseStudy.overview}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
