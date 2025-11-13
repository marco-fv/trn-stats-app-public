"use client";

import React, {
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";

import { ApiPromise } from "@polkadot/api";
import { getApiOptions, getPublicProvider } from "@therootnetwork/api";
import "@therootnetwork/api-types";
import { ApiProps } from "@/utils/types";

const ApiContext: React.Context<ApiProps> = React.createContext({} as unknown as ApiProps);

export function useTrnApi(): ApiProps {
	return useContext(ApiContext);
}

export { ApiPromise };

const TrnProvider: React.FC<{ children: ReactNode }> = (props) => {
	const trnApiRef = useRef<ApiPromise | null>(null);

	const [isApiConnected, setIsApiConnected] = useState(false);
	const [isApiInitialized, setIsApiInitialized] = useState(false);
	const [isApiReady, setIsApiReady] = useState(false);
	const [apiError, setApiError] = useState<null | string>(null);

	const createApiPromise = async () => {
		return await ApiPromise.create({
			...getApiOptions(),
			...getPublicProvider("root"),
		});
	};

	const value = useMemo<ApiProps>(
		() => ({
			trnApi: trnApiRef.current as ApiPromise,
			apiError,
			isApiConnected,
			isApiInitialized,
			isApiReady,
		}),
		[trnApiRef, apiError, isApiConnected, isApiInitialized, isApiReady]
	);

	const reconnect = async () => {
		await new Promise((resolve) => setTimeout(resolve, 1000));
		trnApiRef.current = await createApiPromise();
	};

	const createCallBack = useCallback(async () => {
		try {
			trnApiRef.current = await createApiPromise();

			trnApiRef.current.on("connected", () => setIsApiConnected(true));
			trnApiRef.current.on("disconnected", () => {
				// Only reconnect if the API is not already trying to connect
				if (!trnApiRef.current?.isConnected) {
					reconnect();
				}
				setIsApiConnected(false);
			});

			trnApiRef.current.on("error", (error: Error) => {
				console.log("Error", error);
				setApiError(error.message);
				if (trnApiRef.current?.isConnected) trnApiRef.current.disconnect();
			});
			trnApiRef.current.on("ready", (): void => setIsApiReady(true));

			setIsApiInitialized(true);
		} catch (error: any) {
			console.error("Failed to create API:", error);
			setApiError(error?.message);
		}
	}, []);

	// initial initialization
	useEffect((): (() => void) => {
		createCallBack();

		return () => {
			if (trnApiRef && trnApiRef.current && trnApiRef.current.isConnected)
				trnApiRef.current.disconnect();
		};
	}, [createCallBack]);

	if (!value.isApiInitialized) {
		return null;
	}

	return <ApiContext.Provider value={value}>{props.children}</ApiContext.Provider>;
};

export default TrnProvider;
