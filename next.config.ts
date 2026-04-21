import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseHost = (() => {
	try {
		return supabaseUrl ? new URL(supabaseUrl).hostname : null;
	} catch {
		return null;
	}
})();

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			// Google OAuth avatars
			{ protocol: "https", hostname: "lh3.googleusercontent.com" },
			// Gravatar fallback
			{ protocol: "https", hostname: "www.gravatar.com" },
			// Supabase Storage (kudo-images bucket) — local + production
			...(supabaseHost
				? [
						{
							protocol: supabaseUrl!.startsWith("https") ? ("https" as const) : ("http" as const),
							hostname: supabaseHost,
						},
					]
				: []),
			// Generic Supabase Storage fallback in case env var is missing during build
			{ protocol: "https", hostname: "*.supabase.co" },
			{ protocol: "https", hostname: "*.supabase.in" },
		],
	},
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
