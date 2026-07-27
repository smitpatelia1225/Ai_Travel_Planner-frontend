/**
 * Normalizes numbers into explicitly signed fiat monetary balance notations.
 */
export const formatINR = (value) => {
    const numericValue = Number(value) || 0;
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(numericValue);
};

/**
 * Parses timestamps into a unified high-contrast date interface string.
 */
export const formatDate = (dateInput) => {
    if (!dateInput) return 'N/A';
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return 'Invalid Date';

    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

/**
 * Truncates string signatures gracefully down to specific target width bounds.
 */
export const truncateText = (text, maxLength = 60) => {
    if (!text || text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};