// frontend/src/pages/TripDetails.jsx
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, Download, Bookmark, Check } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import ItineraryTimeline from '../components/trip/ItineraryTimeline';
import PackingList from '../components/trip/PackingList';
import MapViewport from '../components/maps/MapViewport';
import GlassCard from '../components/ui/GlassCard';
import { jsPDF } from 'jspdf';
import api from '../services/api';

export default function TripDetails() {
    const { id } = useParams();
    const { data, loading, error } = useFetch(`api/trips/${id}`);

    const [saved, setSaved] = useState(false);
    const [saveLoading, setSaveLoading] = useState(false);

    const trip = data?.success ? data.data : null;

    // 🛠️ PDF GENERATION: Generates a plain data text manifest from scratch
    const executePDFExport = () => {
        if (!trip) return;

        const doc = new jsPDF('p', 'mm', 'a4');
        let currentY = 20;

        // Document Main Header
        doc.setFont('courier', 'bold');
        doc.setFontSize(18);
        doc.text(`Travel Itinerary: ${trip.destination.toUpperCase()}`, 14, currentY);

        currentY += 10;
        doc.setFontSize(10);
        doc.setFont('courier', 'normal');
        doc.text(`Duration : ${trip.duration} Days`, 14, currentY);
        doc.text(`Travel Dates: : ${new Date(trip.startDate).toLocaleDateString()} - ${new Date(trip.endDate).toLocaleDateString()}`, 14, currentY + 5);
        doc.text(`Budget   : INR ${trip.budget}`, 14, currentY + 10);

        // Divider Line
        currentY += 18;
        doc.line(14, currentY, 196, currentY);

        // Section Title: Itinerary
        currentY += 10;
        doc.setFont('courier', 'bold');
        doc.setFontSize(12);
        doc.text("1. Travel Itinerary", 14, currentY);

        // Table Headers
        currentY += 8;
        doc.setFontSize(9);
        doc.text("DAY", 14, currentY);
        doc.text("TIME", 25, currentY);
        doc.text("ACTIVITY DETAILS", 50, currentY);
        doc.text("COST", 180, currentY);

        currentY += 3;
        doc.line(14, currentY, 196, currentY); // header underline

        // PRE-COMPUTE THE DAY-WISE TOTALS
        const dayGroupedCosts = (trip.itinerary || []).reduce((acc, item) => {
            const dayKey = item.day || 1;
            acc[dayKey] = (acc[dayKey] || 0) + (Number(item.estimatedCost) || 0);
            return acc;
        }, {});

        // Populate Table Data Rows
        doc.setFont('courier', 'normal');

        const itineraryItems = trip.itinerary || [];

        itineraryItems.forEach((item, index) => {
            currentY += 6;

            // Split activity details and calculate real text block footprint height
            const splitActivity = doc.splitTextToSize(item.activity, 120);
            const textLineCount = splitActivity.length;
            const activityBlockHeight = textLineCount > 1 ? (textLineCount - 1) * 4.5 : 0;

            // Page break safeguard tracking (checking total potential footprint of this row)
            if (currentY + activityBlockHeight > 270) {
                doc.addPage();
                currentY = 20;
            }

            // Draw standard row data strings
            doc.text(`${item.day}`, 14, currentY);
            doc.text(`${item.time}`, 25, currentY);
            doc.text(splitActivity, 50, currentY);
            doc.text(`Rs.${item.estimatedCost}`, 180, currentY);

            // Shift coordinate tracker down past the multi-line activity block height
            if (activityBlockHeight > 0) {
                currentY += activityBlockHeight;
            }

            // INJECT DYNAMIC SUB-TOTAL ROW ON LAST SEGMENT OF CURRENT DAY
            const nextItem = itineraryItems[index + 1];
            if (!nextItem || nextItem.day !== item.day) {
                // 🌟 FIX: Increased padding clearance heavily from +7 to +10 to prevent line collisions
                currentY += 10;

                if (currentY > 270) {
                    doc.addPage();
                    currentY = 20;
                }

                // 🌟 FIX: Shifted separator line position slightly up relative to subtotal text block
                doc.line(14, currentY - 4, 196, currentY - 4);
                doc.setFont('courier', 'bold');
                doc.text(`DAY ${item.day} SUB-TOTAL:`, 50, currentY);
                doc.text(`Rs.${dayGroupedCosts[item.day || 1]}`, 180, currentY);
                doc.setFont('courier', 'normal');

                currentY += 4; // Margin spacer after subtotal data output blocks
            }
        });

        // Section Title: Packing List
        if (trip.packingList && trip.packingList.length > 0) {
            currentY += 15;
            if (currentY > 260) { doc.addPage(); currentY = 20; }

            doc.setFont('courier', 'bold');
            doc.setFontSize(12);
            doc.text("2. Packing List", 14, currentY);
            doc.line(14, currentY + 2, 196, currentY + 2);

            currentY += 8;
            doc.setFont('courier', 'normal');
            doc.setFontSize(9);

            trip.packingList.forEach((item) => {
                doc.text(`[ ] ${item}`, 18, currentY);
                currentY += 5;
                if (currentY > 280) { doc.addPage(); currentY = 20; }
            });
        }

        // Trigger safe file manifest download stream action hook
        doc.save(`Itinerary_${trip.destination}.pdf`);
    };

    // 🌟 LIVE APPLICATION VIEW CALCULATOR
    const dayGroupedCosts = (trip?.itinerary || []).reduce((acc, item) => {
        const dayKey = item.day || 1;
        acc[dayKey] = (acc[dayKey] || 0) + (Number(item.estimatedCost) || 0);
        return acc;
    }, {});

    if (loading) {
        return (
            <div className="h-96 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-teal-500/20 border-t-teal-400" />
            </div>
        );
    }

    if (error || !trip) {
        return <div className="p-6 text-red-400 text-xs text-center font-mono">Failed to load matrix telemetry cluster link.</div>;
    }

    return (
        <div className="space-y-6">
            {/* Top Interactive Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors">
                    <ArrowLeft size={14} /> Back to Dashboard
                </Link>

                <div className="flex items-center gap-3">
                    <button
                        onClick={executePDFExport}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-teal-500 text-slate-950 hover:bg-teal-400 border border-teal-400 transition-all shadow-md"
                    >
                        <Download size={14} /> Download Itinerary PDF
                    </button>
                </div>
            </div>

            {/* LIVE DISPLAY CONTAINER NODE */}
            <div className="space-y-6">
                <div className="w-full h-60 md:h-72 rounded-2xl overflow-hidden relative border border-slate-900 shadow-2xl">
                    <img
                        src={trip.heroImage || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"}
                        alt={trip.destination}
                        className="w-full h-full object-cover saturate-[1.1]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 z-10">
                        <div className="space-y-2">
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded-md font-bold uppercase backdrop-blur-sm">
                                Trip Overview
                            </span>
                            <h2 className="text-3xl md:text-4xl font-black text-white uppercase">{trip.destination}</h2>
                            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-300 pt-1">
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={14} className="text-teal-400" />
                                    {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    Budget: <b className="text-teal-300">₹{trip.budget.toLocaleString('en-IN')}</b>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    <div className="lg:col-span-2 space-y-4">
                        <div className="px-1 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Travel Itinerary</div>
                        <GlassCard hoverEffect={false} className="border-slate-900 bg-slate-950/20">
                            {/* 🌟 PASSING DAY TOTALS DIRECTLY INTO TIMELINE */}
                            <ItineraryTimeline itinerary={trip.itinerary} dayTotals={dayGroupedCosts} />
                        </GlassCard>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="px-1 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono mb-3">Trip Location</div>
                            <GlassCard hoverEffect={false} className="border-slate-900 bg-slate-950/20">
                                <MapViewport
                                    coordinates={trip.coordinates || { lat: 28.6139, lng: 77.2090 }}
                                    pointsOfInterest={trip.pointsOfInterest || []}
                                />
                            </GlassCard>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}