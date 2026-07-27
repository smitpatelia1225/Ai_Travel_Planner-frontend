import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Calendar, ArrowRight, ArrowLeft, Sparkles, AlertCircle, CheckCircle2, Bookmark, Download } from 'lucide-react';
import api from '../services/api';
import GlassCard from '../components/ui/GlassCard';
import CustomButton from '../components/ui/CustomButton';
import VibeSelector from '../components/planner/VibeSelector';
import useWeather from '../hooks/useWeather';

export default function Planner() {
    const [step, setStep] = useState(1);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState('');
    const [itineraryResult, setItineraryResult] = useState(null);

    // Save-state monitoring fields
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Form operational variables state tracking matrices
    const [formData, setFormData] = useState({
        destination: '',
        startDate: '',
        endDate: '',
        budget: ''
    });
    const [selectedVibes, setSelectedVibes] = useState([]);

    // Live destination telemetry fetch initialization
    const { weather, loading: weatherLoading, error: weatherError } = useWeather(itineraryResult?.destination);

    // Form inputs mutations handler
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    // Toggle multi-selection vibe arrays hooks 
    const handleToggleVibe = (vibeId) => {
        setSelectedVibes(prev =>
            prev.includes(vibeId)
                ? prev.filter(id => id !== vibeId)
                : [...prev, vibeId]
        );
    };

    // Input data schema validation check
    const isStep1Valid = () => {
        const { destination, startDate, endDate, budget } = formData;
        if (!destination.trim() || !startDate || !endDate || !budget) return false;
        return new Date(startDate) <= new Date(endDate);
    };

    // Final multi-step generation execution pipeline trigger
    const handleGenerateTrip = async () => {
        if (!isStep1Valid() || selectedVibes.length === 0 || generating) return;

        setError('');
        setGenerating(true);
        setIsSaved(false);
        setStep(3);

        const finalPayload = {
            ...formData,
            vibes: selectedVibes
        };

        try {
            // 1. Kick off the asynchronous process
            const initializationResponse = await api.post('trips', finalPayload);
            const { jobId } = initializationResponse.data;

            const sleep = (ms) => new Promise(res => setTimeout(res, ms));

            let isCompiled = false;
            let fallbackBreakoutCounter = 0;

            // 2. Poll the status until completion or timeout breakout
            while (!isCompiled && fallbackBreakoutCounter < 30) {
                await sleep(4000);
                fallbackBreakoutCounter++;

                const checkStatus = await api.get(`trips/status/${jobId}`);

                if (checkStatus.data.status === 'completed') {
                    isCompiled = true;
                    const finalizedTripDocumentData = checkStatus.data.data;

                    setItineraryResult(finalizedTripDocumentData);
                    break;
                }

                if (checkStatus.data.status === 'failed') {
                    throw new Error(checkStatus.data.error || "Generation matrix failure.");
                }
            }

            if (!isCompiled) throw new Error("Processing queue deadline limit reached.");

        } catch (axiosErr) {
            console.error("--- MATRIX SYSTEM INTEL ROUTE EXCEPTION ---", axiosErr);
            const fallbackMsg = axiosErr.response?.data?.message || axiosErr.message || "Pipeline error.";
            setError(fallbackMsg);
            setStep(2);
        } finally {
            setGenerating(false);
        }
    };

    // 🌟 HELPER ACTION 1: PERSIST TRIP TO SAVED ARCHIVES IN DATABASE
    const handleSaveTrip = async () => {
        if (!itineraryResult || isSaved || isSaving) return;

        try {
            setIsSaving(true);
            setError('');

            const response = await api.post('trips/save', {
                destination: itineraryResult.destination,
                startDate: formData.startDate,
                endDate: formData.endDate,
                budget: formData.budget,
                vibes: selectedVibes,
                itinerary: itineraryResult.itinerary,
                packingList: itineraryResult.packingList
            });

            if (response.data.success || response.status === 200 || response.status === 201) {
                setIsSaved(true);
            }
        } catch (saveErr) {
            console.error("Failed to persist trip document cluster:", saveErr);
            setError(saveErr.response?.data?.message || "Failed to preserve itinerary metadata.");
        } finally {
            setIsSaving(false);
        }
    };

    // 🌟 HELPER ACTION 2: DOWNLOAD PDF VIA STANDARD SYSTEM FORMATTING INTERFACES
    const handleDownloadPDF = () => {
        window.print();
    };

    // Helper helper to format object matrices safely 
    const groupedItinerary = React.useMemo(() => {
        if (!itineraryResult || !Array.isArray(itineraryResult.itinerary)) return {};
        return itineraryResult.itinerary.reduce((acc, item) => {
            const dayKey = item.day || 1;
            if (!acc[dayKey]) acc[dayKey] = [];
            acc[dayKey].push(item);
            return acc;
        }, {});
    }, [itineraryResult]);

    return (
        <div className="max-w-3xl mx-auto space-y-8 print:max-w-full print:p-0">
            {/* Header Identity Display Layer */}
            <div className="space-y-1 print:hidden">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    Trip Planner
                </h1>
                <p className="text-xs text-teal-400 font-mono mt-0.5">Create a personalized travel itinerary based on your destination, budget, and preferences.</p>
            </div>

            {/* Global Visual Step Index Pipeline Bar */}
            <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-900 p-3 rounded-xl max-w-md print:hidden">
                <div className={`text-xs font-mono font-bold ${step === 1 ? 'text-teal-400' : 'text-slate-500'}`}>01 Trip Details</div>
                <div className="h-[1px] flex-1 bg-slate-800" />
                <div className={`text-xs font-mono font-bold ${step === 2 ? 'text-teal-400' : 'text-slate-500'}`}>02 Travel Preferences</div>
                <div className="h-[1px] flex-1 bg-slate-800" />
                <div className={`text-xs font-mono font-bold ${step === 3 ? 'text-teal-400' : 'text-slate-500'}`}>03 Create Trip</div>
            </div>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-xs text-red-400 rounded-xl flex items-center gap-3 print:hidden">
                    <AlertCircle size={16} className="text-red-500 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Active Render Window Swapping Switch Frame Container */}
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <GlassCard className="p-6 space-y-6">
                            <div className="border-b border-slate-900 pb-3">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Where do you want to go?</h3>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Destination</label>
                                    <div className="relative">
                                        <Compass size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="text"
                                            name="destination"
                                            value={formData.destination}
                                            onChange={handleInputChange}
                                            placeholder="e.g. Tokyo, Kyoto, Paris"
                                            className="w-full bg-slate-950/60 border border-slate-900 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500/30 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Departure Date</label>
                                        <div className="relative">
                                            <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                                            <input
                                                type="date"
                                                name="startDate"
                                                value={formData.startDate}
                                                onChange={handleInputChange}
                                                className="w-full bg-slate-950/60 border border-slate-900 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-teal-500/30 transition-all custom-date-input"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Return Date</label>
                                        <div className="relative">
                                            <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                                            <input
                                                type="date"
                                                name="endDate"
                                                value={formData.endDate}
                                                onChange={handleInputChange}
                                                className="w-full bg-slate-950/60 border border-slate-900 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-teal-500/30 transition-all custom-date-input"
                                            />
                                        </div>
                                        {formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate) && (
                                            <p className="text-[10px] text-red-400 font-mono mt-1">Return date must be after departure date.</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Total Budget (INR - ₹)</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 font-bold">₹</span>
                                        <input
                                            type="number"
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleInputChange}
                                            placeholder="e.g. 75000"
                                            className="w-full bg-slate-950/60 border border-slate-900 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500/30 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <CustomButton
                                    variant="primary"
                                    size="md"
                                    disabled={!isStep1Valid()}
                                    onClick={() => setStep(2)}
                                    className="group"
                                >
                                    Next <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                </CustomButton>
                            </div>
                        </GlassCard>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <GlassCard className="p-6 space-y-6">
                            <VibeSelector
                                selectedVibes={selectedVibes}
                                onToggleVibe={handleToggleVibe}
                            />

                            <div className="flex justify-between items-center pt-4 border-t border-slate-900">
                                <CustomButton
                                    variant="secondary"
                                    size="md"
                                    onClick={() => setStep(1)}
                                    className="border-slate-900 text-slate-400"
                                >
                                    <ArrowLeft size={14} /> Back
                                </CustomButton>

                                <CustomButton
                                    variant="primary"
                                    size="md"
                                    disabled={selectedVibes.length === 0 || generating}
                                    onClick={handleGenerateTrip}
                                    className="bg-gradient-to-r from-teal-500 to-emerald-500"
                                >
                                    <Sparkles size={14} /> Generate Itinerary
                                </CustomButton>
                            </div>
                        </GlassCard>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <GlassCard hoverEffect={false} className="p-6 space-y-6 min-h-[400px] flex flex-col justify-between print:bg-white print:text-black print:border-none print:shadow-none">
                            {generating ? (
                                <div className="flex-1 flex flex-col items-center justify-center space-y-4 my-12 print:hidden">
                                    <div className="relative flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-12 w-12 border-2 border-teal-500/10 border-t-teal-400" />
                                        <Sparkles size={16} className="text-teal-400 absolute animate-pulse" />
                                    </div>
                                    <div className="text-center space-y-1">
                                        <p className="text-xs font-mono text-slate-300 uppercase tracking-widest animate-pulse">Generating your itinerary...</p>
                                        <p className="text-[10px] font-mono text-slate-500">Please wait while we create your personalized travel plan.</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4 flex-1 flex flex-col">
                                    <div className="flex items-center gap-2.5 text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-4 py-3 rounded-xl text-xs font-mono print:hidden">
                                        <CheckCircle2 size={15} />
                                        <span>Your itinerary has been generated successfully.</span>
                                    </div>

                                    {/* Live Destination Climate Node Data Dashboard */}
                                    {weather && !weatherError && (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-900/40 border border-slate-900 rounded-xl p-4 font-mono text-xs print:hidden">
                                            <div className="flex items-center gap-3 col-span-2 sm:col-span-1 border-b sm:border-b-0 sm:border-r border-slate-800 pb-3 sm:pb-0">
                                                <img
                                                    src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                                                    alt="weather status"
                                                    className="w-10 h-10 bg-slate-950/50 rounded-lg border border-slate-800"
                                                />
                                                <div>
                                                    <p className="text-slate-500 uppercase text-[10px] tracking-wider">Temperature</p>
                                                    <p className="text-xl font-black text-slate-100">{weather.temp}°C</p>
                                                </div>
                                            </div>

                                            <div className="space-y-0.5 pl-2 border-r border-slate-800/60">
                                                <p className="text-slate-500 uppercase text-[10px] tracking-wider">Weather</p>
                                                <p className="text-slate-200 font-bold capitalize">{weather.condition}</p>
                                                <p className="text-[10px] text-slate-400">{weather.description}</p>
                                            </div>

                                            <div className="space-y-0.5 pl-2">
                                                <p className="text-slate-500 uppercase text-[10px] tracking-wider">Humidity</p>
                                                <p className="text-slate-200 font-bold">{weather.humidity}%</p>
                                                <p className="text-[10px] text-teal-400">Current Conditions</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Printable Manifest Layout Area */}
                                    {itineraryResult && (
                                        <div className="space-y-6">
                                            <div>
                                                <p className="text-teal-400 font-bold text-sm print:text-black print:text-base">📍 Destination: {itineraryResult.destination}</p>
                                                {itineraryResult.packingList && itineraryResult.packingList.length > 0 && (
                                                    <p className="text-slate-400 text-[11px] mt-1 print:text-slate-700">🎒 Packing List: {itineraryResult.packingList.join(', ')}</p>
                                                )}
                                            </div>
                                            <div className="h-[1px] bg-slate-800 my-2 print:bg-slate-300" />

                                            <div className="space-y-6">
                                                {/* Optimized Safe Matrix Object Engine Render Mapping */}
                                                {Object.entries(groupedItinerary).map(([dayNumber, dayActivities]) => {
                                                    const daySubtotal = dayActivities.reduce((sum, act) => {
                                                        const cleanCost = String(act.estimatedCost).replace(/[^0-9.]/g, '');
                                                        return sum + (Number(cleanCost) || 0);
                                                    }, 0);

                                                    return (
                                                        <div key={dayNumber} className="border border-slate-900/80 bg-slate-950/40 rounded-xl p-4 space-y-3 print:border-slate-200 print:bg-white">
                                                            <div className="flex items-center justify-between border-b border-slate-900 pb-2 print:border-slate-200">
                                                                <span className="text-amber-400 font-black tracking-wider uppercase text-xs print:text-amber-700">
                                                                    Day {dayNumber}
                                                                </span>
                                                                <span className="text-[11px] font-mono font-bold bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded border border-teal-500/20 print:bg-slate-100 print:text-black print:border-slate-300">
                                                                    Day Total: ₹{daySubtotal.toLocaleString('en-IN')}
                                                                </span>
                                                            </div>

                                                            <div className="space-y-2.5">
                                                                {dayActivities.map((item, idx) => (
                                                                    <div key={idx} className="text-xs text-slate-300 flex items-start gap-2 last:border-0 print:text-black">
                                                                        <span className="text-slate-500 font-bold shrink-0 font-mono">[{item.time || 'All Day'}]</span>
                                                                        <div className="flex-1">
                                                                            <span className="text-white font-medium print:text-black">{item.activity}</span>
                                                                            <span className="text-slate-500 text-[11px] block mt-0.5">
                                                                                Location: <span className="text-slate-400 print:text-slate-600">{item.location || 'N/A'}</span> • Cost: ₹{Number(String(item.estimatedCost).replace(/[^0-9.]/g, '') || 0).toLocaleString('en-IN')}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* 🌟 USER ACTIONS INTERFACE PANEL */}
                                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-900 print:hidden">
                                        <CustomButton
                                            variant="secondary"
                                            size="md"
                                            onClick={() => {
                                                setStep(1);
                                                setItineraryResult(null);
                                                setSelectedVibes([]);
                                            }}
                                            className="border-slate-900 text-slate-400"
                                        >
                                            Create Another Trip
                                        </CustomButton>

                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={handleSaveTrip}
                                                disabled={isSaved || isSaving}
                                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border ${isSaved
                                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 cursor-not-allowed'
                                                    : 'bg-slate-950 border-slate-800 hover:border-teal-500/50 text-slate-300 hover:text-teal-400'
                                                    }`}
                                            >
                                                <Bookmark size={14} className={isSaving ? 'animate-pulse' : ''} />
                                                {isSaving ? 'Saving...' : isSaved ? 'Trip Saved!' : 'Save Trip'}
                                            </button>

                                            <button
                                                onClick={handleDownloadPDF}
                                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 hover:brightness-110 shadow-lg shadow-teal-500/10 transition-all cursor-pointer"
                                            >
                                                <Download size={14} />
                                                Download PDF
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </GlassCard>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}