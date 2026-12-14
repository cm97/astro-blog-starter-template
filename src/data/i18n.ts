// Language versions of pages, for hreflang tags and language links.
// Prices stay in US dollars and the refund rule keeps the same meaning in every language.
import { BUZZYFLY_CONFIG } from "./monetization";

const site = BUZZYFLY_CONFIG.siteUrl;

export const STORE_ALTERNATES = [
	{ hreflang: "en", href: `${site}/store/` },
	{ hreflang: "es", href: `${site}/es/store/` },
	{ hreflang: "pt", href: `${site}/pt/store/` },
	{ hreflang: "fr", href: `${site}/fr/store/` },
	{ hreflang: "de", href: `${site}/de/store/` },
	{ hreflang: "x-default", href: `${site}/store/` },
];

export const HOME_ALTERNATES = [
	{ hreflang: "en", href: `${site}/` },
	{ hreflang: "es", href: `${site}/es/` },
	{ hreflang: "pt", href: `${site}/pt/` },
	{ hreflang: "fr", href: `${site}/fr/` },
	{ hreflang: "de", href: `${site}/de/` },
	{ hreflang: "x-default", href: `${site}/` },
];

/** Spanish short refund rule. Same meaning as BUZZYFLY_CONFIG.guaranteeShort. */
export const GUARANTEE_SHORT_ES = "Reembolso en 30 días si no puedes acceder a la app o no es lo que se describe.";

/** Spanish refund rule. Same meaning as BUZZYFLY_CONFIG.guarantee. */
export const GUARANTEE_ES =
	"Reembolso en un plazo de 30 días si no puedes entrar en la app o no es lo que describía la ficha del producto. No hay reembolsos por cambio de opinión una vez que has tenido acceso.";

/** Portuguese (Brazil) short refund rule. Same meaning as BUZZYFLY_CONFIG.guaranteeShort. */
export const GUARANTEE_SHORT_PT = "Reembolso em 30 dias se você não conseguir acessar o app ou ele não for como descrito.";

/** Portuguese (Brazil) refund rule. Same meaning as BUZZYFLY_CONFIG.guarantee. */
export const GUARANTEE_PT =
	"Reembolso em até 30 dias se você não conseguir entrar no app ou se ele não for o que a descrição do produto dizia. Não há reembolso por mudança de ideia depois que você já teve acesso.";

/** French short refund rule. Same meaning as BUZZYFLY_CONFIG.guaranteeShort. */
export const GUARANTEE_SHORT_FR = "Remboursement sous 30 jours si vous ne pouvez pas accéder à l’app ou si elle n’est pas conforme à la description.";

/** French refund rule. Same meaning as BUZZYFLY_CONFIG.guarantee. */
export const GUARANTEE_FR =
	"Remboursement sous 30 jours si vous ne pouvez pas accéder à l’application ou si elle ne correspond pas à la description du produit. Pas de remboursement pour simple changement d’avis une fois que vous y avez eu accès.";

/** German short refund rule. Same meaning as BUZZYFLY_CONFIG.guaranteeShort. */
export const GUARANTEE_SHORT_DE = "30 Tage Erstattung, wenn Sie nicht auf die App zugreifen können oder sie nicht wie beschrieben ist.";

/** German refund rule. Same meaning as BUZZYFLY_CONFIG.guarantee. */
export const GUARANTEE_DE =
	"30 Tage Erstattung, wenn Sie nicht in die App kommen oder sie nicht dem entspricht, was die Produktbeschreibung angegeben hat. Keine Erstattung bei bloßer Meinungsänderung, nachdem Sie Zugang hatten.";
