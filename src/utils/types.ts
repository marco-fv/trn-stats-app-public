import { ApiPromise } from "@polkadot/api";

export interface ApiProps {
	trnApi: ApiPromise;
	apiError: string | null;
	isApiConnected: boolean;
	isApiInitialized: boolean;
	isApiReady: boolean;
}
