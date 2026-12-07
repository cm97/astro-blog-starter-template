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

// Fresh content for the videos page. Product facts: Digital System $49 (zip of checklists/templates/scripts), Weekly Reset $15, Onboarding Kit $29, Follow-Up Templates $19, Bundle $97. One-time payment. 7-day refund on the system.
export const EXPLAINER_VIDEOS: ExplainerVideo[] = [
	{
		slug: "complete-bundle",
		title: "Complete Bundle — $97, every Buzzyfly product in one zip",
		description: "The Digital System, Onboarding Kit, Follow-Up Templates and Weekly Reset in one download. One-time $97.",
		seconds: 36,
		poster: "/videos/meet-buzzyfly.svg",
		views: "11.2K",
		published: "2 hours ago",
		slides: [
			["BUNDLE", "$97 one-time", "Everything in one zip."],
			["INSIDE", "All products", "System + kits + templates."],
			["DOWNLOAD", "Instant zip", "Checklists, templates, scripts."],
		],
		script: "The Complete Bundle is ninety-seven dollars one-time. You get the Digital System, the Onboarding Kit, Follow-Up Templates and the Weekly Reset, all in one zip. Unzip and use the checklists, templates and scripts right away.",
	},
	{
		slug: "meet-buzzyfly",
		title: "Meet Buzzyfly — the $49 Digital System that holds a slammed week",
		description: "Zip folders of checklists, templates and scripts for coaches and solo service providers. One-time $49. 7-day refund.",
		seconds: 32,
		poster: "/videos/whats-inside-the-app.svg",
		views: "9.4K",
		published: "5 hours ago",
		slides: [
			["SYSTEM", "$49 one-time", "Zip of checklists, templates, scripts."],
			["TODAY", "Who needs you", "And the email to send."],
			["REFUND", "7 days", "On the Digital System."],
		],
		script: "Buzzyfly is the forty-nine dollar Digital System. A zip of checklists, templates and scripts for coaches and solo service providers. It shows who to follow up with today and gives you the email. One-time payment. Seven-day refund on the system.",
	},
	{
		slug: "whats-inside-the-app",
		title: "Inside the $49 Digital System — checklists, templates, scripts",
		description: "What you get in the zip: follow-up checklists, onboarding templates, weekly reset scripts.",
		seconds: 28,
		poster: "/videos/weekly-reset.svg",
		views: "7.8K",
		published: "1 day ago",
		slides: [
			["FOLDERS", "Checklists", "Templates and scripts."],
			["FOLLOW-UP", "Who to nudge", "Ready-to-send emails."],
			["RESET", "Monday plan", "20-minute weekly reset."],
		],
		script: "Inside the forty-nine dollar Digital System zip. Folders of checklists, templates and scripts. Follow-up lists, onboarding steps, and the Monday reset. One-time payment. No subscription.",
	},
	{
		slug: "weekly-reset",
		title: "Weekly Reset — $15 for a 20-minute Monday",
		description: "The Monday reset checklist and scripts. Sold on its own for $15 or inside the $49 system and $97 bundle.",
		seconds: 30,
		poster: "/videos/onboarding-kit.svg",
		views: "6.5K",
		published: "2 days ago",
		slides: [
			["MONDAY", "20-minute reset", "Clear, prioritize, plan."],
			["SCRIPTS", "Ready to use", "Same way every week."],
			["PRICE", "$15 one-time", "Or inside the system."],
		],
		script: "The Weekly Reset is fifteen dollars. A twenty-minute Monday checklist and scripts so your week still works by Thursday. Get it on its own, or inside the Digital System and the Bundle.",
	},
	{
		slug: "onboarding-kit",
		title: "Client Onboarding Kit — $29 so week one is documented",
		description: "10-step onboarding checklists and templates for every new client. $29 one-time.",
		seconds: 34,
		poster: "/videos/follow-up-emails.svg",
		views: "8.1K",
		published: "3 days ago",
		slides: [
			["WEEK ONE", "10 steps", "Welcome. Intake. Kickoff."],
			["SAME", "Every client", "No rebuild from memory."],
			["PRICE", "$29 one-time", "Or inside the system."],
		],
		script: "The Client Onboarding Kit is twenty-nine dollars. Ten-step checklists and templates so every new client gets the same first week. Welcome, intake, kickoff — ready to use. Or get it inside the Digital System.",
	},
	{
		slug: "follow-up-templates",
		title: "Follow-Up Templates — $19, emails ready to send",
		description: "Follow-up email templates and checklists for quiet leads and late invoices. $19 one-time.",
		seconds: 26,
		poster: "/videos/meet-buzzyfly.svg",
		views: "5.9K",
		published: "4 days ago",
		slides: [
			["FOLLOW-UP", "Templates ready", "Quiet lead. Late invoice."],
			["SEND", "Copy and send", "No writing from scratch."],
			["PRICE", "$19 one-time", "Or inside the system."],
		],
		script: "Follow-Up Templates are nineteen dollars. Ready-to-send emails and checklists for quiet leads, proposals and late invoices. Copy, personalize, send. Or get them inside the Digital System and Bundle.",
	},
];

export function getVideo(slug: string) {
	return EXPLAINER_VIDEOS.find((v) => v.slug === slug) ?? null;
}

export function fmtTime(s: number) {
	return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}
