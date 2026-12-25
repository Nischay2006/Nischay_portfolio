"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BatteryFull,
  Car,
  Check,
  Clock,
  MapPin,
  QrCode,
  Wifi,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { cn } from "@/lib/utils";

interface SmartSpotMobileShowcaseProps {
  project: Project;
}

const parkingBays = [
  { id: "A1", row: "A", available: false },
  { id: "A2", row: "A", available: true },
  { id: "A3", row: "A", available: true },
  { id: "A4", row: "A", available: false },
  { id: "B1", row: "B", available: true },
  { id: "B2", row: "B", available: false },
  { id: "B3", row: "B", available: true },
  { id: "B4", row: "B", available: true },
];

const timeSlots = [
  { label: "09:00 – 11:00", duration: "2 hrs", start: "09:00", end: "11:00" },
  { label: "11:30 – 13:30", duration: "2 hrs", start: "11:30", end: "13:30" },
  { label: "14:00 – 16:30", duration: "2.5 hrs", start: "14:00", end: "16:30" },
];

const userJourneySteps = [
  {
    step: "01",
    title: "Explore live parking availability",
    detail:
      "Driver opens the native Java/XML Android client and inspects live zone occupancy with clear green open bays and red occupied stalls.",
  },
  {
    step: "02",
    title: "Select a parking slot and time window",
    detail:
      "Tap an available green bay and set the booking start and end timestamps before driving to the facility.",
  },
  {
    step: "03",
    title: "Confirm the reservation",
    detail:
      "Request posts to the Node.js backend API, which validates slot availability and updates the MySQL database.",
  },
  {
    step: "04",
    title: "Receive the QR-based booking pass",
    detail:
      "App generates a scannable QR booking confirmation pass tied to your selected bay and active time window.",
  },
];

export function SmartSpotMobileShowcase({
  project,
}: SmartSpotMobileShowcaseProps) {
  const { caseStudy } = project;
  const [selectedBay, setSelectedBay] = useState("A2");
  const [selectedWindow, setSelectedWindow] = useState(timeSlots[0]);
  const [screen, setScreen] = useState<"availability" | "booking" | "pass">(
    "availability"
  );

  const openCount = parkingBays.filter((b) => b.available).length;

  return (
    <div className="space-y-7">
      {/* Main Product Showcase: Realistic Android Hardware Frame + User Journey */}
      <div className="grid items-start gap-8 border border-white/10 bg-[#090C12] p-5 sm:p-7 lg:grid-cols-12">
        {/* Left: Realistic Android Smartphone Presentation */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="mb-3 flex w-full max-w-[295px] items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <span>Android Prototype</span>
            <span>Java / XML Client</span>
          </div>

          {/* Sculpted Smartphone Bezel */}
          <div className="relative w-full max-w-[295px] rounded-[2.4rem] border-[3px] border-white/20 bg-[#030406] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.9)] ring-1 ring-white/5">
            {/* Earpiece & Camera */}
            <div className="mx-auto mb-2 flex w-24 items-center justify-center gap-2">
              <span className="h-1 w-12 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15 ring-1 ring-white/10" />
            </div>

            {/* Inner Screen Glass */}
            <div className="flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[1.85rem] border border-white/10 bg-[#0B0F14]">
              {/* Realistic Android Status Bar + App Toolbar */}
              <div>
                <div className="flex items-center justify-between bg-[#030406] px-5 py-2 font-mono text-[10px] text-slate-300">
                  <span>09:42</span>
                  <div className="flex items-center gap-2">
                    <Wifi className="h-3 w-3" />
                    <BatteryFull className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 bg-[#0E141E] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center bg-sky-400/15 text-sky-300">
                      <Car className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold leading-none text-white">
                        SmartSpot
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] text-slate-400">
                        Main Lot · Block A–B
                      </p>
                    </div>
                  </div>
                  <span className="border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
                    {openCount} FREE
                  </span>
                </div>
              </div>

              {/* Screen Transition Stage */}
              <div className="flex-1 p-4">
                <AnimatePresence mode="wait">
                  {screen === "availability" && (
                    <motion.div
                      key="screen-availability"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span>SELECT PARKING BAY</span>
                        <span className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <span className="h-1.5 w-1.5 bg-emerald-400" />
                            Open
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-300">
                            <span className="h-1.5 w-1.5 bg-rose-400" />
                            Busy
                          </span>
                        </span>
                      </div>

                      {/* Parking Lot Asphalt Layout */}
                      <div className="space-y-3 border border-white/10 bg-[#05070A] p-3">
                        <div className="grid grid-cols-4 gap-2">
                          {parkingBays.slice(0, 4).map((bay) => {
                            const selected = selectedBay === bay.id && bay.available;
                            return (
                              <button
                                key={bay.id}
                                type="button"
                                disabled={!bay.available}
                                onClick={() => bay.available && setSelectedBay(bay.id)}
                                className={cn(
                                  "flex h-14 flex-col items-center justify-center border font-mono text-xs font-bold transition-all",
                                  !bay.available
                                    ? "cursor-not-allowed border-rose-500/40 bg-rose-500/15 text-rose-300"
                                    : selected
                                      ? "border-emerald-300 bg-emerald-400 text-[#05070C]"
                                      : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                )}
                              >
                                <span>{bay.id}</span>
                                <span className="mt-0.5 text-[8px] font-normal">
                                  {!bay.available ? "FULL" : selected ? "PICKED" : "OPEN"}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Driving Lane Divider */}
                        <div className="flex items-center gap-2 py-0.5">
                          <div className="h-px flex-1 border-t border-dashed border-white/20" />
                          <span className="font-mono text-[8px] tracking-widest text-slate-500">
                            DRIVE LANE
                          </span>
                          <div className="h-px flex-1 border-t border-dashed border-white/20" />
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                          {parkingBays.slice(4, 8).map((bay) => {
                            const selected = selectedBay === bay.id && bay.available;
                            return (
                              <button
                                key={bay.id}
                                type="button"
                                disabled={!bay.available}
                                onClick={() => bay.available && setSelectedBay(bay.id)}
                                className={cn(
                                  "flex h-14 flex-col items-center justify-center border font-mono text-xs font-bold transition-all",
                                  !bay.available
                                    ? "cursor-not-allowed border-rose-500/40 bg-rose-500/15 text-rose-300"
                                    : selected
                                      ? "border-emerald-300 bg-emerald-400 text-[#05070C]"
                                      : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                )}
                              >
                                <span>{bay.id}</span>
                                <span className="mt-0.5 text-[8px] font-normal">
                                  {!bay.available ? "FULL" : selected ? "PICKED" : "OPEN"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setScreen("booking")}
                        className="group flex w-full items-center justify-between bg-[#F4F6FB] px-4 py-3 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                      >
                        <span>Reserve Slot {selectedBay}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </motion.div>
                  )}

                  {screen === "booking" && (
                    <motion.div
                      key="screen-booking"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="border-b border-white/10 pb-3">
                        <p className="font-mono text-[10px] text-sky-300">
                          SLOT {selectedBay} SELECTED
                        </p>
                        <p className="mt-0.5 font-display text-sm font-semibold text-white">
                          Set Start &amp; End Window
                        </p>
                      </div>

                      <div className="space-y-2">
                        {timeSlots.map((slot) => {
                          const active = selectedWindow.label === slot.label;
                          return (
                            <button
                              key={slot.label}
                              type="button"
                              onClick={() => setSelectedWindow(slot)}
                              className={cn(
                                "flex w-full items-center justify-between border px-3.5 py-3 text-left font-mono text-xs transition-colors",
                                active
                                  ? "border-sky-300 bg-sky-400/15 text-white"
                                  : "border-white/10 bg-[#05070A] text-slate-300 hover:border-white/25"
                              )}
                            >
                              <span className="inline-flex items-center gap-2">
                                <Clock className="h-3.5 w-3.5 text-sky-300" />
                                {slot.label}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {active ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : slot.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="border border-white/10 bg-[#05070A] p-3 font-mono text-[10px] text-slate-400">
                        MySQL Sync: Writes booking row with start &amp; end window via Node.js API.
                      </div>

                      <button
                        type="button"
                        onClick={() => setScreen("pass")}
                        className="group flex w-full items-center justify-between bg-[#F4F6FB] px-4 py-3 font-mono text-xs font-bold text-[#030406] transition-colors hover:bg-sky-300 hover:text-[#030406]"
                      >
                        <span>Confirm &amp; Generate Pass</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </motion.div>
                  )}

                  {screen === "pass" && (
                    <motion.div
                      key="screen-pass"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="border border-emerald-400/35 bg-emerald-500/10 p-3 text-center">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          Booking Confirmed
                        </p>
                      </div>

                      <div className="flex flex-col items-center bg-[#F4F6FB] p-5 text-[#030406]">
                        <QrCode className="h-28 w-28 stroke-[1.6]" />
                        <p className="mt-2 font-mono text-[10px] font-bold tracking-widest">
                          SMARTSPOT-{selectedBay}-{selectedWindow.start.replace(":", "")}
                        </p>
                      </div>

                      <div className="divide-y divide-white/10 border border-white/10 bg-[#05070A] font-mono text-[11px]">
                        <div className="flex justify-between px-3 py-2">
                          <span className="text-slate-400">Assigned Bay</span>
                          <span className="font-bold text-white">Bay {selectedBay}</span>
                        </div>
                        <div className="flex justify-between px-3 py-2">
                          <span className="text-slate-400">Time Window</span>
                          <span className="text-sky-300">
                            {selectedWindow.start} – {selectedWindow.end}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Realistic Android Bottom Navigation Bar */}
              <div className="grid grid-cols-3 border-t border-white/10 bg-[#030406] font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setScreen("availability")}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 transition-colors",
                    screen === "availability" ? "text-sky-300" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Lots</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScreen("booking")}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 transition-colors",
                    screen === "booking" ? "text-sky-300" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>Booking</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScreen("pass")}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 transition-colors",
                    screen === "pass" ? "text-sky-300" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>QR Pass</span>
                </button>
              </div>
            </div>

            <div className="mx-auto mt-2.5 h-1 w-20 rounded-full bg-white/15" />
          </div>
        </div>

        {/* Right: User Journey Timeline & Architecture Summary */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-300">
              End-to-End Driver Journey
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-white">
              Reservation Workflow
            </h3>
          </div>

          {/* Connected Vertical Stepper Timeline */}
          <div className="relative space-y-4 border-l border-white/15 pl-5">
            {userJourneySteps.map((item) => (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1 flex h-3 w-3 items-center justify-center bg-[#090C12] ring-2 ring-sky-300"
                >
                  <span className="h-1 w-1 bg-sky-300" />
                </span>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Step {item.step}
                </p>
                <h4 className="mt-0.5 font-display text-sm font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Accurate System Pipeline Strip (No Express.js) */}
          <div className="border border-white/10 bg-[#030406] p-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Verified Data Path
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-white">
              <span className="border border-white/15 bg-[#0B0F14] px-3 py-1.5">
                Android Java / XML Client
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-sky-300" />
              <span className="border border-white/15 bg-[#0B0F14] px-3 py-1.5">
                Node.js Backend
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-sky-300" />
              <span className="border border-white/15 bg-[#0B0F14] px-3 py-1.5">
                MySQL Database (XAMPP)
              </span>
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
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
                Proposed Solution
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {caseStudy.overview}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Three-Tier Architecture */}
      {caseStudy.architectureLayers && (
        <ArchitectureDiagram
          layers={caseStudy.architectureLayers}
          accent="cyan"
          title="Android Java/XML Client → Node.js Backend → MySQL (XAMPP)"
        />
      )}
    </div>
  );
}
