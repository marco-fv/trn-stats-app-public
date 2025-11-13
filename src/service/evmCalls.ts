"use server";
export async function fetchEVMCalls(blockRange: [number, number]) {
	const endpoint =
		"https://mongo-rest-api.au.prod.rootnet.app/ingestor/transactions/txInBlockRange";

	const transactions = await fetch(endpoint, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			fromBlock: blockRange[0],
			toBlock: blockRange[1],
			limit: 100
		}),
	}).then((res) => res.json());

	const active = (transactions as { from: string }[]).reduce(
		(active, item) => {
			if (!active[item.from]) active[item.from] = 0;
			active[item.from] += 1;

			return active;
		},
		{} as Record<string, any>
	);

	return { transactions, active };
}
