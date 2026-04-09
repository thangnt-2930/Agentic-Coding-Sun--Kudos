import { redirect } from "next/navigation";

export default function Home() {
	const eventStartDate = process.env.NEXT_PUBLIC_EVENT_START_DATE;

	if (eventStartDate) {
		const eventDate = new Date(eventStartDate);
		if (eventDate.getTime() > Date.now()) {
			redirect("/countdown");
		}
	}

	return (
		<div className="flex items-center justify-center min-h-screen bg-[var(--color-bg-primary)]">
			<p className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
				Welcome to Sun Annual Awards 2025
			</p>
		</div>
	);
}
