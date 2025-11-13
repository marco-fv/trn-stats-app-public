import config from "@/utils/config";
import { getData } from "@/utils/indexedDB";

export async function fetchERC721BridgeVolume() {
	const eras = await getData("eras");
	const lines = [];

	for (const blockRange of eras) {
		const { eraIndex, blockStart, blockEnd } = blockRange;
		const { totalCollection, totalNFT } = await fetchBridgingTotal([blockStart, blockEnd]);
		console.log(`Processing range: ${blockStart}-${blockEnd}, era: ${eraIndex}`);
		lines.push([eraIndex, blockStart, blockEnd, totalCollection, totalNFT]);
	}

	return lines;
}

async function fetchBridgingTotal(blockRange: [number, number]) {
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
    block(where: {height: {_gte: ${blockRange[0]}}, _and: {height: {_lte: ${blockRange[1]}}}, events: {name: {_eq: "Nft.BridgedMint"}, extrinsic_id: {_is_null: true}}}) {
      id
      events {
        name
        args
      }
    }
  }
}
	`,
		}),
	}).then(
		(res) =>
			res.json() as unknown as {
				data: { archive: { block: { id: string; events: { name: string; args: {} }[] }[] } };
			}
	);

	const records = blocks
		.map(({ events }) => {
			const bridgedMintEvents = events.filter(({ name }) => name === "Nft.BridgedMint");
			return bridgedMintEvents.map(({ args }) => args);
		})
		.flat() as { collectionId: number; serialNumbers: number[] }[];

	const { totalCollection, totalNFT } = records.reduce<{
		totalCollection: number[];
		totalNFT: number;
	}>(
		(total, record) => {
			const { collectionId, serialNumbers } = record;

			if (!total.totalCollection.includes(collectionId)) total.totalCollection.push(collectionId);
			total.totalNFT += serialNumbers.length;

			return total;
		},
		{ totalCollection: [], totalNFT: 0 }
	);

	return {
		totalCollection: totalCollection.length,
		totalNFT,
	};
}
