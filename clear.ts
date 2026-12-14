import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/** Personal /clear alias for starting a fresh session, like /new. */
export default function (pi: ExtensionAPI) {
	pi.registerCommand("clear", {
		description: "Start a fresh session (alias for /new)",
		handler: async (_args, ctx) => {
			await ctx.waitForIdle();
			// Session replacement reloads the runtime and invalidates this ctx.
			await ctx.newSession();
		},
	});
}
