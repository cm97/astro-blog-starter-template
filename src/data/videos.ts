export type ExplainerSlide = [string, string, string];

export type ExplainerVideo = {
	slug: string;
	title: string;
	description: string;
	seconds: number;
	poster: string;
	slides: ExplainerSlide[];
	script: string;
	views: string;
	published: string;
};

// Product facts: Digital System $49 browser app, Weekly Reset $15, Onboarding App $29, Follow-Ups App $19. One-time. 30-day refund if you can't get into the app or it isn't as described.
export const EXPLAINER_VIDEOS: ExplainerVideo[] = [
	{
		slug: "meet-buzzyfly",
		title: "Meet Buzzyfly — the $49 Digital System that holds a slammed week",
		description: "Browser app for coaches and solo service providers. Today screen, onboarding, weekly reset, follow-ups. One-time $49.",
		seconds: 32,
		poster: "/videos/whats-inside-the-app.svg",
		views: "9.4K",
		published: "5 hours ago",
		slides: [
			["SYSTEM", "$49 one-time", "Browser app. No download."],
			["TODAY", "Who needs you", "And the email to send."],
			["REFUND", "30 days", "If you can't access the app."],
		],
		script: "Buzzyfly is the forty-nine dollar Digital System. A browser app for coaches and solo service providers. It shows who to follow up with today and gives you the email. One-time payment. Opens after checkout.",
	},
	{
		slug: "whats-inside-the-app",
		title: "Inside the $49 Digital System — Today, onboarding, reset, follow-ups",
		description: "What the browser app does: follow-ups, onboarding steps, weekly reset.",
		seconds: 28,
		poster: "/videos/weekly-reset.svg",
		views: "7.8K",
		published: "1 day ago",
		slides: [
			["TODAY", "Due now", "Follow-up or onboarding step."],
			["ONBOARD", "10 steps", "Same for every new client."],
			["RESET", "Monday plan", "20-minute weekly reset."],
		],
		script: "Inside the forty-nine dollar Digital System. Today screen, onboarding plan, weekly reset and follow-up emails. Open it in your browser. One-time payment. No subscription.",
	},
	{
		slug: "weekly-reset",
		title: "Weekly Reset App — $15 for a 20-minute Monday",
		description: "The Monday reset checklist. Sold on its own for $15 or inside the $49 system.",
		seconds: 30,
		poster: "/videos/onboarding-kit.svg",
		views: "6.5K",
		published: "2 days ago",
		slides: [
			["MONDAY", "20-minute reset", "Clear, prioritize, plan."],
			["SCRIPTS", "Ready to use", "Same way every week."],
			["PRICE", "$15 one-time", "Or inside the system."],
		],
		script: "The Weekly Reset App is fifteen dollars. A twenty-minute Monday checklist so your week still works by Thursday. Get it on its own, or inside the Digital System.",
	},
	{
		slug: "onboarding-kit",
		title: "Client Onboarding App — $29 so week one is documented",
		description: "10-step onboarding plan for every new client. $29 one-time.",
		seconds: 34,
		poster: "/videos/follow-up-emails.svg",
		views: "8.1K",
		published: "3 days ago",
		slides: [
			["WEEK ONE", "10 steps", "Welcome. Intake. Kickoff."],
			["SAME", "Every client", "No rebuild from memory."],
			["PRICE", "$29 one-time", "Or inside the system."],
		],
		script: "The Client Onboarding App is twenty-nine dollars. Ten-step plan so every new client gets the same first week. Welcome, intake, kickoff — ready to use. Or get it inside the Digital System.",
	},
	{
		slug: "follow-up-templates",
		title: "Follow-Ups App — $19, emails ready to send",
		description: "Follow-up emails for quiet leads and late invoices. $19 one-time.",
		seconds: 26,
		poster: "/videos/meet-buzzyfly.svg",
		views: "5.9K",
		published: "4 days ago",
		slides: [
			["FOLLOW-UP", "Emails ready", "Quiet lead. Late invoice."],
			["SEND", "Copy and send", "No writing from scratch."],
			["PRICE", "$19 one-time", "Or inside the system."],
		],
		script: "Follow-Ups App is nineteen dollars. Ready-to-send emails for quiet leads, proposals and late invoices. Copy, personalize, send. Or get them inside the Digital System.",
	},
];

export function getVideo(slug: string) {
	return EXPLAINER_VIDEOS.find((v) => v.slug === slug) ?? null;
}

export function fmtTime(s: number) {
	return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}
