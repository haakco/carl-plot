import { ClientOnly } from "vike-react/ClientOnly";
import { ExplorerLayout } from "@/components/explorer/ExplorerLayout";

/** Prerendered into the HTML; the explorer replaces it once the browser has loaded it. */
function Intro() {
	return (
		<main className="mx-auto flex h-screen max-w-xl flex-col justify-center gap-3 bg-background px-6 text-foreground">
			<h1 className="font-sans text-2xl font-medium">Complex Explorer</h1>
			<p className="text-muted-foreground">
				An interactive complex function explorer. Drag poles and zeros onto the complex plane and
				watch GPU-accelerated domain coloring show how they shape the function, in 2D or as a 3D
				magnitude surface.
			</p>
			<p className="text-muted-foreground">
				Built{" "}
				<a href="https://haak.co/" className="underline hover:text-foreground">
					by HaakCo
				</a>
				. Loading the explorer…
			</p>
		</main>
	);
}

export default function Page() {
	return (
		<ClientOnly fallback={<Intro />}>
			<ExplorerLayout />
		</ClientOnly>
	);
}
