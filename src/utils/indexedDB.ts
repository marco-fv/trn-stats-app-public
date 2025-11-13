import { openDB } from "idb";

const DB_NAME = "statisticsDB";
const ERA_STORE_NAME = "eras";
const INDEX_STORE_NAME = "indexStore";
const WALLET_STORE_NAME = "walletStore";
const TRANSFER_VOLUME_STORE_NAME = "transferVolumeStore";
const STAKING_VOLUME_STORE_NAME = "stakingVolumeStore";
const ERC20_BRIDGE_VOLUME_STORE_NAME = "erc20BridgeVolumeStore";
const ERC721_BRIDGE_VOLUME_STORE_NAME = "erc721BridgeVolumeStore";
const NFT_MINT_VOLUME_STORE_NAME = "nftMintVolumeStore";

export const initDB = async () => {
	const db = await openDB(DB_NAME, 1, {
		upgrade(db) {
			db.createObjectStore(ERA_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(INDEX_STORE_NAME, { keyPath: "key" });
			db.createObjectStore(WALLET_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(TRANSFER_VOLUME_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(STAKING_VOLUME_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(ERC20_BRIDGE_VOLUME_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(ERC721_BRIDGE_VOLUME_STORE_NAME, { keyPath: "id", autoIncrement: true });
			db.createObjectStore(NFT_MINT_VOLUME_STORE_NAME, { keyPath: "id", autoIncrement: true });
		},
	});
	return db;
};

export const saveData = async (key: string, data: any) => {
	const db = await initDB();
	if (key === "eras") {
		await db.clear(ERA_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(ERA_STORE_NAME, item);
		});
	} else if (key === "activeWallets") {
		await db.clear(WALLET_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(WALLET_STORE_NAME, item);
		});
	} else if (key === "transferVolume") {
		await db.clear(TRANSFER_VOLUME_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(TRANSFER_VOLUME_STORE_NAME, item);
		});
	} else if (key === "stakingVolume") {
		await db.clear(STAKING_VOLUME_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(STAKING_VOLUME_STORE_NAME, item);
		});
	} else if (key === "erc20BridgeVolume") {
		await db.clear(ERC20_BRIDGE_VOLUME_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(ERC20_BRIDGE_VOLUME_STORE_NAME, item);
		});
	} else if (key === "erc721BridgeVolume") {
		await db.clear(ERC721_BRIDGE_VOLUME_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(ERC721_BRIDGE_VOLUME_STORE_NAME, item);
		});
	} else if (key === "nftMintVolume") {
		await db.clear(NFT_MINT_VOLUME_STORE_NAME);
		data.forEach(async (item: any) => {
			await db.put(NFT_MINT_VOLUME_STORE_NAME, item);
		});
	} else {
		await db.put(INDEX_STORE_NAME, { key, data });
	}
};

export const getData = async (key: string) => {
	const db = await initDB();
	if (key === "eras") {
		return await db.getAll(ERA_STORE_NAME);
	} else if (key === "activeWallets") {
		return await db.getAll(WALLET_STORE_NAME);
	} else if (key === "transferVolume") {
		return await db.getAll(TRANSFER_VOLUME_STORE_NAME);
	} else if (key === "stakingVolume") {
		return await db.getAll(STAKING_VOLUME_STORE_NAME);
	} else if (key === "erc20BridgeVolume") {
		return await db.getAll(ERC20_BRIDGE_VOLUME_STORE_NAME);
	} else if (key === "erc721BridgeVolume") {
		return await db.getAll(ERC721_BRIDGE_VOLUME_STORE_NAME);
	} else if (key === "nftMintVolume") {
		return await db.getAll(NFT_MINT_VOLUME_STORE_NAME);
	} else {
		const item = await db.get(INDEX_STORE_NAME, key);
		return item ? item.data : null;
	}
};
