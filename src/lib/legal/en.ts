import { company as c } from '#lib/company.js';
import { languageCookie, type LegalTexts } from './shared.js';

const officeAddress = `${c.street}, ${c.postalCode} Belgrade, Serbia`;
const sameChanges = 'We may update this policy. The date at the top shows the latest version.';

export const en: LegalTexts = {
	officeAddress,
	registerName: 'Serbian Business Registers Agency (APR)',
	ui: {
		lastUpdated: 'Last updated:',
		companyHeading: 'Company details',
		navLabel: 'Legal',
		name: 'Company',
		office: 'Registered office',
		register: 'Register',
		regNumber: 'Registration number (MB)',
		taxId: 'Tax ID (PIB)',
		established: 'Established',
		email: 'Email',
		privacyEmail: 'Privacy contact'
	},

	privacy: {
		title: 'Privacy Policy',
		description: `How ${c.name} collects, uses and protects personal data on this website.`,
		intro:
			'This policy explains what personal data we collect when you use this website, why we collect it, and what rights you have. We collect as little as possible.',
		sections: [
			{
				heading: 'Data controller',
				body: [
					`The controller of your personal data is ${c.name}, ${officeAddress} (registration number ${c.registrationNumber}, tax ID ${c.taxId}). For any privacy question, write to ${c.privacyEmail}.`
				]
			},
			{
				heading: 'What data we collect',
				body: [
					'We only collect data in these cases:',
					{
						list: [
							'Server logs. When you open a page, the server records your IP address, the date and time, the page requested, the page you came from and your browser type. This happens automatically on every website.',
							'Messages you send us. If you contact us by email or through a form on this website, we receive your name, email address and what you write, plus any other details you choose to give.',
							'Your language choice. The language you pick is remembered in a cookie (see the Cookie Policy).'
						]
					},
					"We don't use analytics, advertising or tracking tools, and we don't build profiles of visitors. We don't ask for special categories of data (such as health data), so please don't send them."
				]
			},
			{
				heading: 'Why we use it, and the legal basis',
				body: [
					{
						list: [
							'Server logs: to deliver the website, keep it secure and find errors. Legal basis: our legitimate interest in a secure, working website.',
							'Messages: to answer you and, if you ask, to prepare an offer or a contract. Legal basis: steps taken at your request before entering into a contract, or our legitimate interest in answering inquiries.',
							'Legal obligations: where a law requires us to keep or hand over data (for example, accounting rules). Legal basis: compliance with a legal obligation.'
						]
					},
					'We process data under the Serbian Law on Personal Data Protection (Official Gazette of RS, No. 87/2018) and, where it applies, the EU General Data Protection Regulation (GDPR, Regulation (EU) 2016/679).'
				]
			},
			{
				heading: 'How long we keep it',
				body: [
					{
						list: [
							'Server logs: for a short period, only as long as needed for security and error analysis, then deleted.',
							'Messages: as long as needed to handle your request and any follow-up, then deleted, unless a law requires us to keep them longer.',
							`Language cookie: up to ${languageCookie.days} days, on your device.`
						]
					}
				]
			},
			{
				heading: 'Who receives your data',
				body: [
					"We don't sell or rent personal data. We only share it with:",
					{
						list: [
							'hosting and email providers, who process it on our behalf and under our instructions',
							'professional advisers (accountants, lawyers), when needed',
							'public authorities, when the law requires it'
						]
					}
				]
			},
			{
				heading: 'Transfers outside Serbia',
				body: [
					'We are based in Serbia. Some service providers may process data in other countries. In that case we only use providers in countries with an adequate level of protection, or with appropriate safeguards such as standard contractual clauses.'
				]
			},
			{
				heading: 'Security',
				body: [
					'This website is only served over an encrypted connection (HTTPS), and we protect data against loss and unauthorised access with technical and organisational measures. Still, no transmission over the internet is completely secure.'
				]
			},
			{
				heading: 'Your rights',
				body: [
					'You have the right to:',
					{
						list: [
							'know what data we hold about you and get a copy',
							'have incorrect data corrected',
							'have your data erased',
							'restrict processing',
							'receive your data in a portable format',
							'object to processing based on our legitimate interest',
							'withdraw your consent at any time, where processing is based on consent, without affecting earlier processing'
						]
					},
					`To use any of these rights, write to ${c.privacyEmail}. We reply within 30 days.`
				]
			},
			{
				heading: 'Complaints',
				body: [
					'You can complain to the Commissioner for Information of Public Importance and Personal Data Protection of the Republic of Serbia (Bulevar kralja Aleksandra 15, Belgrade, www.poverenik.rs). If you live in the EU, you can also complain to the data protection authority in your country.'
				]
			},
			{
				heading: 'Children',
				body: ["This website isn't aimed at children under 16, and we don't knowingly collect their data."]
			},
			{
				heading: 'Links to other websites',
				body: ['This website may link to other websites. Their owners are responsible for their own privacy practices.']
			},
			{ heading: 'Changes', body: [sameChanges] }
		]
	},

	cookies: {
		title: 'Cookie Policy',
		description: 'Which cookies this website uses, and why.',
		intro:
			'Cookies are small text files a website stores in your browser. This website uses as few as possible: one, and only so that it works the way you expect.',
		sections: [
			{
				heading: 'Cookies we use',
				body: [
					'This website sets one cookie:',
					{
						list: [
							`${languageCookie.name}: remembers the language you chose, so your next visit opens in that language. Set by this website (first-party), essential, kept for up to ${languageCookie.days} days.`
						]
					}
				]
			},
			{
				heading: "What we don't use",
				body: [
					"We don't use analytics, advertising, social media or other tracking cookies, and no third party sets cookies through this website. If we ever add a cookie that needs your consent, we'll ask for it first and update this policy."
				]
			},
			{
				heading: 'Managing cookies',
				body: [
					"You can delete or block cookies in your browser settings. If you block the language cookie, the website still works, but it may not remember your language."
				]
			},
			{
				heading: 'More information',
				body: [`How we handle personal data is described in the Privacy Policy. Questions: ${c.privacyEmail}.`]
			},
			{ heading: 'Changes', body: [sameChanges] }
		]
	},

	terms: {
		title: 'Terms of Use',
		description: 'The rules for using this website.',
		intro: `These terms apply to everyone who uses this website, which is operated by ${c.name}. By using the website, you accept them.`,
		sections: [
			{
				heading: 'About us',
				body: [
					`${c.name}, ${officeAddress}, registration number ${c.registrationNumber}, tax ID ${c.taxId}. Contact: ${c.email}.`
				]
			},
			{
				heading: 'Using the website',
				body: [
					'You may use this website for lawful personal and business purposes. You must not:',
					{
						list: [
							'use it in a way that breaks the law or harms others',
							'try to gain unauthorised access to the website, its server or its data',
							'disrupt or overload it, including with automated requests',
							'copy its content on a large scale with automated tools'
						]
					}
				]
			},
			{
				heading: 'Content and intellectual property',
				body: [
					'All content on this website (texts, images, graphics, logos, design and code) belongs to us or to those who licensed it to us, and is protected by copyright and trademark law. You may view it and share links to it. Any other use, including copying, editing or republishing, needs our written permission.'
				]
			},
			{
				heading: 'Accuracy of information',
				body: [
					"We take care to keep the information on this website correct and up to date, but we can't guarantee that it is complete, accurate or current. It is general information, not professional advice, and may change without notice."
				]
			},
			{
				heading: 'Availability',
				body: [
					"We may change, suspend or stop the website, or parts of it, at any time. We don't guarantee that it will always be available or free of errors."
				]
			},
			{
				heading: 'Limitation of liability',
				body: [
					"To the extent the law allows, we aren't liable for damage arising from the use of this website or from relying on its content. This doesn't limit liability for intent or gross negligence, or any rights you have under mandatory consumer protection law."
				]
			},
			{
				heading: 'Links to other websites',
				body: [
					"Links to other websites are provided for convenience. We have no control over those websites and aren't responsible for their content."
				]
			},
			{
				heading: 'Privacy',
				body: ['How we handle personal data is described in the Privacy Policy and the Cookie Policy.']
			},
			{
				heading: 'Changes to these terms',
				body: [
					'We may update these terms. The version published on this website applies from its publication date, shown at the top.'
				]
			},
			{
				heading: 'Applicable law and disputes',
				body: [
					'These terms are governed by the law of the Republic of Serbia. Disputes are decided by the competent court in Belgrade. If you are a consumer, you keep the protection of the mandatory laws of the country where you live.'
				]
			}
		]
	},

	legal: {
		title: 'Legal Information',
		description: `Veneto.app is an independent private digital platform developed and operated by ${c.name}. It is not an official website of any public body.`,
		intro: `Veneto.app is an independent private digital platform developed and operated by ${c.name}.`,
		sections: [
			{
				heading: 'Not an official website',
				body: [
					'It is not an official website of Regione del Veneto, any province or municipality, the Italian Government, the European Union, tourism authorities, chambers of commerce, funding agencies or managing bodies.'
				]
			},
			{
				heading: 'Funding information',
				body: ['Funding information is provided for general informational purposes.']
			},
			{
				heading: 'No guaranteed results',
				body: [
					'Registration, membership or publication of an opportunity does not guarantee eligibility, application approval, funding, investment or commercial results.'
				]
			},
			{
				heading: 'Separate agreements for services',
				body: [
					'Professional services, funding applications, consultancy, project management and technical implementation are subject to separate agreements, scopes and fees.'
				]
			},
			{
				heading: 'Copyright',
				body: [
					`Unless stated otherwise, all content on this website belongs to ${c.name}. See the Terms of Use.`
				]
			},
			{
				heading: 'Contact',
				body: [`General inquiries: ${c.email}. Privacy questions: ${c.privacyEmail}.`]
			}
		]
	}
};
