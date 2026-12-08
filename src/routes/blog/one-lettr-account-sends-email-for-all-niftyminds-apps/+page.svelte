<script lang="ts">
	import {
		BlogPost,
		Lead,
		Heading,
		Paragraph,
		TldrList,
		Quote,
		Callout,
		Faq,
		FaqItem,
		ProductNote
	} from '$lib/components/blog';

	const faqItems = [
		{
			question: 'How can an agency manage several apps or clients from one Lettr account?',
			lead: 'With teams.',
			rest: 'One Lettr account can belong to several teams, each with its own sending domains, API keys, and billing, so an agency can give each app or client a team of its own. A team\'s plan sets how many sending domains it includes: 1 on Free, 10 on Pro, and unlimited on Business and Enterprise.'
		},
		{
			question: 'How did niftyminds integrate Lettr?',
			lead: "With an AI coding assistant working from Lettr's API documentation.",
			rest: 'niftyminds CEO Michal Presse described deployment as "super fast," and the agency never needed Lettr support.'
		},
		{
			question: 'What does niftyminds send through Lettr?',
			lead: "Automated communication from BarberFlow and from the agency's in-house client apps.",
			rest: 'BarberFlow messages reach the customers who book, the barbers, and the salon owners, and the in-house client apps send their own regular automated messages.'
		},
		{
			question: 'How much time did niftyminds save by switching to Lettr?',
			lead: 'Hundreds of hours from automating communication, and dozens more from managing everything in one place.',
			rest: ''
		}
	];

	const faqs = faqItems.map(({ question, lead, rest }) => ({ question, answer: [lead, rest].filter(Boolean).join(' ') }));
</script>

<BlogPost
	category="Case study"
	title="niftyminds saved hundreds of hours by automating multiple apps' email from a single Lettr account"
	seoTitle="One Lettr Account for All niftyminds Apps"
	excerpt="niftyminds, the Czech agency behind the BarberFlow booking app, moved the email of all its apps onto one Lettr account. This case study covers why the agency chose Lettr, how an AI coding assistant built the integration from the API documentation, and the hundreds of hours automated communication has saved."
	metaDescription="The Czech agency behind BarberFlow traded multiple email vendor accounts for a single Lettr account, and saved hundreds of hours by automating communications."
	author={{ name: 'Jack Zagorski', role: 'Content specialist', avatar: '/images/authors/jack.jpg' }}
	date="December 8, 2026"
	datetime="2026-12-08"
	readTime="4 min read"
	slug="one-lettr-account-sends-email-for-all-niftyminds-apps"
	{faqs}
>
	<Lead>
		<a href="https://www.niftyminds.cz/en">niftyminds</a> is a Czech marketing agency that pairs
		modern tooling with senior specialists. Alongside their client work they build apps of their
		own.
	</Lead>

	<Paragraph>
		Their flagship app is <a href="https://www.barberflow.cz/en">BarberFlow</a>, a next-generation
		booking system for barbershops and barbers that's designed to take full advantage of AI, with
		bookings, reminders, social media marketing, email, up-front payments, and even barbershop
		inventory. BarberFlow alone sends automated email to three audiences, and each
		of niftyminds' other in-house client apps sends regular automated messages, so email is a core
		part of everything the agency builds.
	</Paragraph>

	<Paragraph>
		This case study covers how niftyminds moved all of their apps' email under one Lettr account
		and saved <strong>hundreds of hours</strong> by automating their communication.
	</Paragraph>

	<Callout variant="info" title="TL;DR">
		<TldrList>
			<li>
				<strong>The problem</strong>: niftyminds wanted to fully automate BarberFlow's
				communication and to manage the email of all their internal apps from one place.
			</li>
			<li>
				<strong>The switch</strong>: an AI coding assistant built the integration from Lettr's API
				documentation, and support was never needed.
			</li>
			<li>
				<strong>The result</strong>: hundreds of hours saved through automated communication, dozens
				more through managing all email in one place.
			</li>
		</TldrList>
	</Callout>

	<Heading level={2}>The challenge: automating and consolidating disparate email sending</Heading>

	<Paragraph>
		Before Lettr, niftyminds was sending email with a disparate stack of tools, each with its own
		login credentials, its own API keys, and its own dashboard. None of them showed the agency's
		sending as a whole. They therefore wanted to migrate all of their sending to a single platform
		that would be <strong>easy to set up with AI-ready API documentation</strong>.
	</Paragraph>

	<Paragraph>
		niftyminds also wanted to fully automate the communications coming from their
		apps, including their flagship app, BarberFlow, which sends to three different audiences: the
		customers who book, the barbers, and the salon owners.
	</Paragraph>

	<ProductNote />

	<Heading level={2}>The solution: one Lettr account for all sending domains</Heading>

	<Paragraph>
		niftyminds tested other email tools before they chose Lettr, a platform for
		<a href="/blog/what-is-transactional-email/">transactional email</a> and
		<a href="/email-marketing/">marketing campaigns</a>.
	</Paragraph>

	<Paragraph>
		<a href="https://www.linkedin.com/in/michalpresse/">Michal Presse</a>, founder and CEO of
		niftyminds, on why the agency chose Lettr:
	</Paragraph>

	<Quote>
		What we find really cutting-edge is being able to have many accounts (domains, etc.) under just
		one roof, since we have many tools out there in the wild.
	</Quote>

	<Paragraph>
		In Lettr, one account can belong to <strong>several teams</strong>, and each team has its own
		sending domains, API keys, and billing. An agency can keep its apps in one team or give each app
		or client a team of its own, and switch between teams from the same account.
	</Paragraph>

	<Paragraph>
		Setting up Lettr was as easy as niftyminds had wanted. An AI coding assistant built the
		integration from
		<a href="https://docs.lettr.com/api-reference/introduction">Lettr's API documentation</a>, fast
		enough that deployment time was not worth measuring, and niftyminds
		<strong>never needed Lettr support</strong>.
	</Paragraph>

	<Paragraph>
		Also very important for niftyminds is
		<a href="/platform/deliverability/">deliverability</a>. To help boost this, Lettr generates the DNS records each sending domain needs for SPF, DKIM, and DMARC,
		guides the DNS setup, and lets a domain send only once its records verify, then checks them
		again every day. It also suppresses bounced addresses, complaints, and unsubscribes
		automatically, which protects the sender reputation the automated messages depend on.
	</Paragraph>

	<Heading level={2}>The outcome: hundreds of hours saved, one platform for all email</Heading>

	<Paragraph>niftyminds CEO Michal Presse on what changed after the migration to Lettr:</Paragraph>

	<Quote>
		Automating our communication with Lettr has saved us hundreds of hours. And managing everything
		under one agency account, instead of multiple accounts registered under different emails, has
		saved us dozens more hours. Specifically for me, that means a lot fewer headaches in the
		company.
	</Quote>

	<Paragraph>
		Presse says the niftyminds colleagues involved with Lettr name four benefits: easy setup, easy
		management, <strong>no forgotten logins or passwords</strong>, and everything in one place.
	</Paragraph>

	<Paragraph>
		Every new app that niftyminds has built since they started using Lettr has been connected to
		Lettr from the start; the agency plans to do the same with every app they build next.
	</Paragraph>

	<Heading level={2}>FAQ</Heading>

	<Faq>
		{#each faqItems as item}
			<FaqItem question={item.question}><strong>{item.lead}</strong> {item.rest}</FaqItem>
		{/each}
	</Faq>

	<Heading level={2}>Bottom line</Heading>

	<Paragraph>
		niftyminds' email was spread across multiple accounts, each registered under a different email
		address with its own password to keep track of. Moving these all under
		<strong>one Lettr account</strong> removed that overhead, while automated communication saved
		the team hundreds of hours, and niftyminds now connects every new app they build to Lettr from
		the start. To try Lettr, <a href="https://app.lettr.com/register">create a free account</a>, or
		read the <a href="https://docs.lettr.com/learn/settings/teams">team management docs</a> to see
		how to manage several teams from one account.
	</Paragraph>
</BlogPost>
