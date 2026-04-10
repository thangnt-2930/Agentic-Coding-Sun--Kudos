import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Montserrat_Alternates } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin", "vietnamese"],
	weight: ["400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
});

const montserratAlt = Montserrat_Alternates({
	variable: "--font-montserrat-alt",
	subsets: ["latin", "vietnamese"],
	weight: ["700"],
	display: "swap",
});

const digitalNumbers = localFont({
	src: "../../public/fonts/DigitalNumbers-Regular.ttf",
	variable: "--font-digital",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Sun Annual Awards 2025",
	description: "Sun Annual Awards 2025 - Root Further. Celebrate and recognize outstanding contributions.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="vi">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${montserratAlt.variable} ${digitalNumbers.variable} antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
