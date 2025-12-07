import { Email } from "../types";

const generateId = () => Math.random().toString(36).substring(2, 15);

const FIRST_NAMES = ["Alice", "Bob", "Charlie", "Diana", "Evan", "Fiona", "George", "Hannah"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis"];
const DOMAINS = ["gmail.com", "outlook.com", "company.com", "tech.io"];

const TEMPLATES = [
    {
        subject: "Project Deadline Question",
        body: "Hi team, just checking in on the deadline for the Phoenix project. Are we still on track for Friday? I need to know so I can update the client.",
        type: "Neutral"
    },
    {
        subject: "Extremely Disappointed with Service",
        body: "I have been trying to reach support for 3 days now with no response. This is unacceptable. My account is locked and I cannot conduct business. Fix this immediately!",
        type: "Angry"
    },
    {
        subject: "Great job on the presentation!",
        body: "Hey! Just wanted to say the presentation today was fantastic. The client seemed really impressed with the new designs. Keep up the good work!",
        type: "Positive"
    },
    {
        subject: "Invoice #4023 Inquiry",
        body: "Hello, I received invoice #4023 but the amount seems incorrect based on our contract. Can someone please review this and send a corrected version?",
        type: "Neutral"
    },
    {
        subject: "Urgent: Server Down",
        body: "The production server is returning 500 errors. Users are reporting outages across all regions. We need immediate assistance.",
        type: "Urgent"
    }
];

export const generateMockEmail = (): Email => {
    const randomTemplate = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    
    return {
        id: generateId(),
        sender: `${firstName} ${lastName}`,
        senderEmail: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${DOMAINS[Math.floor(Math.random() * DOMAINS.length)]}`,
        subject: randomTemplate.subject,
        body: randomTemplate.body,
        timestamp: new Date().toISOString(),
        isRead: false,
        status: 'unprocessed'
    };
};

export const getInitialEmails = (): Email[] => {
    return Array.from({ length: 3 }).map(() => generateMockEmail());
};