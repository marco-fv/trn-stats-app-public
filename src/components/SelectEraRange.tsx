"use client";
import React, { useState, useEffect } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import { getData, saveData } from "../utils/indexedDB";
import { LoadingButton } from "@mui/lab";
import { fetchEraPaidEvents } from "@/service/fetchEraRange";
import { useTrnApi } from "@/providers/TrnProvider";

const SelectEraRange: React.FC<{ onComplete: (startEra: number, endEra: number) => void }> = ({
	onComplete,
}) => {
	const [startEraIndex, setStartEraIndex] = useState<number>(0);
	const [endEraIndex, setEndEraIndex] = useState<number>(0);
	const [loading, setLoading] = useState(false);
	const { trnApi } = useTrnApi();

	useEffect(() => {
		const loadEraIndexes = async () => {
			const eras = await getData("eras");
			if (eras && eras.length > 0) {
				const startIndex = eras[0].eraIndex;
				const endIndex = eras[eras.length - 1].eraIndex;
				setStartEraIndex(startIndex);
				setEndEraIndex(endIndex);
			}
		};

		loadEraIndexes();
	}, []);

	const handleNext = () => {
		onComplete(startEraIndex, endEraIndex);
	};

	const handleStartEraIndexChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setStartEraIndex(Number(event.target.value));
	};

	const handleEndEraIndexChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setEndEraIndex(Number(event.target.value));
	};

	const handleReset = async () => {
		setLoading(true);
		const data = await fetchEraPaidEvents(trnApi);
		const filteredData = data.filter(
			(era) => era.eraIndex >= startEraIndex && era.eraIndex <= endEraIndex
		);
		await saveData("eras", filteredData);
		await saveData("lastEraIndex", filteredData[filteredData.length - 1].eraIndex);
		setLoading(false);
	};

	return (
		<Box padding={4}>
			<Typography variant="h4" gutterBottom>
				Select Era Range
			</Typography>
			<Box display="flex" sx={{ flexDirection: "column" }} gap={2}>
				<Box display="flex" alignItems="center" gap={2}>
					<TextField
						label="Start Era Index"
						type="number"
						value={startEraIndex}
						onChange={handleStartEraIndexChange}
					/>
					<TextField
						label="End Era Index"
						type="number"
						value={endEraIndex}
						onChange={handleEndEraIndexChange}
					/>
					<LoadingButton loading={loading} variant="contained" onClick={handleReset}>
						Reset
					</LoadingButton>
				</Box>
				<Box>
					<Button variant="contained" onClick={handleNext}>
						Next
					</Button>
				</Box>
			</Box>
		</Box>
	);
};

export default SelectEraRange;
