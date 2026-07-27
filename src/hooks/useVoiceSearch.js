import { useState, useEffect, useRef } from 'react';

export default function useVoiceSearch(onTranscriptComplete) {
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setError('Web Speech API infrastructure not resolved on current viewport client.');
            return;
        }

        const instance = new SpeechRecognition();
        instance.continuous = false;
        instance.interimResults = false;
        instance.lang = 'en-US';

        instance.onstart = () => setIsListening(true);
        instance.onend = () => setIsListening(false);
        instance.onerror = (event) => setError(`Hardware link execution error code: ${event.error}`);

        instance.onresult = (event) => {
            const speechToText = event.results[0][0].transcript;
            if (onTranscriptComplete) {
                onTranscriptComplete(speechToText);
            }
        };

        recognitionRef.current = instance;
    }, [onTranscriptComplete]);

    const toggleListening = () => {
        if (!recognitionRef.current) return;
        if (isListening) {
            recognitionRef.current.stop();
        } else {
            setError(null);
            recognitionRef.current.start();
        }
    };

    return { isListening, error, toggleListening };
}