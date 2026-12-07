const subject = "Portfolio inquiry";
const body = "Hi Facundo,\n\nI found your portfolio and would like to get in touch about...\n\nBest,\n";

export const contactEmailLink = `mailto:facundofurlan7@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
