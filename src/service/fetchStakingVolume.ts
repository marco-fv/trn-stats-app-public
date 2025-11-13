import { ApiDecoration } from "@polkadot/api/types";
import { ApiPromise } from "@polkadot/api";
import { getData } from "@/utils/indexedDB";
export async function fetchStakingVolume(api: ApiPromise) {
	const eras = await getData("eras");
	const lines = [];

	for (const blockRange of eras) {
		const { eraIndex, blockStart, blockEnd, blockEndHash } = blockRange;
		const apiAt = await api.at(blockEndHash);
		const staking = await fetchStakers(apiAt, eraIndex);
		console.log(`Processing range: ${blockStart}-${blockEnd}, era: ${eraIndex}`);
		lines.push([eraIndex, blockStart, blockEnd, staking.totalStake, staking.totalStakers]);
	}

	return lines;
}

async function fetchStakers(api: ApiDecoration<"promise">, eraIndex: number) {
	const totalStake = await api.query.staking.erasTotalStake(eraIndex);
	const validators = await fetchValidators(api);
	const stakes = await api.query.staking.erasStakers.multi(
		validators.map((validator) => [eraIndex, validator])
	);

	const totalStakers = stakes.reduce((totalStakers, stake) => {
		if (stake.own.isEmpty) return totalStakers;
		return (totalStakers += 1 + stake.others.toArray().length); // 1 validator + other nominators
	}, 0);

	return {
		totalStake: totalStake.toNumber() / 10 ** 6,
		totalStakers,
	};
}

async function fetchValidators(api: ApiDecoration<"promise">) {
	const entries = await api.query.staking.validators.entries();
	return entries.map(([key]) => (key.toHuman() as string[]).shift());
}
