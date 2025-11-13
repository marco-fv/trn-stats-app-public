import config from "@/utils/config";
import { getData } from "@/utils/indexedDB";
import { fetchEVMCalls } from "./evmCalls";

export async function fetchActiveWallets() {
	const eras = await getData("eras");
	const lines = [];

	for (const blockRange of eras) {
		const eraIndex = blockRange.eraIndex;
		const range = [blockRange.blockStart, blockRange.blockEnd] as [number, number];
		console.log(`Processing range: ${range[0]}-${range[1]}, era: ${eraIndex}`);
		const substrate = await fetchSubstrateCalls(range);
		const evm = await fetchEVMCalls(range);
		const activeSubstrateWallets = Object.keys(substrate.active).length;
		const activeEVMWallets = Object.keys(evm.active).length;
		const totalTransactions = substrate.extrinsics.length + evm.transactions.length;
		const totalCalls = substrate.calls.length;

		lines.push([
			eraIndex,
			...range,
			activeSubstrateWallets + activeEVMWallets,
			eraIndex <= 450 ? totalTransactions + totalCalls : totalCalls + evm.transactions.length,
		]);
	}

	return lines;
}

async function fetchSubstrateCalls(blockRange: [number, number]) {
	const endpoint = config().endpoint;
	const {
		data: {
			archive: { block: blocks },
		},
	} = await fetch(endpoint, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			query: `
	{
	  archive {
	    block(where: {height: {_gte: ${blockRange[0]}}, _and: {height: {_lte: ${blockRange[1]}}, extrinsics: {signature: {_is_null: false}}}, extrinsics: {}}, order_by: {height: desc}) {
	      height
	      timestamp
	      extrinsics {
	        from: signature
	        id
	      }
				calls {
					name
					origin
				}
	    }
	  }
	}
	`,
		}),
	}).then((res) => res.json());

	const extrinsics = blocks
		.map((block: { extrinsics: any }) => block.extrinsics)
		.flat()
		.filter((extrinsic: { from: string }) => !!extrinsic.from)
		.map((extrinsic: { from: { address: any } }) => {
			const {
				from: { address: from },
			} = extrinsic;
			return { ...extrinsic, from };
		});
	const calls = blocks
		.map((block: { calls: any }) => block.calls)
		.flat()
		.filter(
			(call: { origin?: { value?: { __kind?: string } } }) =>
				call?.origin?.value && call.origin.value.__kind !== "None"
		);
	const active = (extrinsics as { from: string }[]).reduce(
		(active, item) => {
			if (!active[item.from]) active[item.from] = 0;
			active[item.from] += 1;
			return active;
		},
		{} as Record<string, any>
	);
	return { extrinsics, calls, active };
}
