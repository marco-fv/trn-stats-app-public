"use client";
import React, { useState, useEffect } from "react";
import {
	Box,
	TextField,
	Button,
	Typography,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	TablePagination,
} from "@mui/material";
import { exportToCsv } from "../utils/csvExport";
import { getData, saveData } from "../utils/indexedDB";
import { useTrnApi } from "@/providers/TrnProvider";
import { fetchEraPaidEvents } from "@/service/fetchEraRange";
import LoadingButton from "@mui/lab/LoadingButton";

const eraHeader = ["Era Index", "Block Start", "Block Start Hash", "Block End", "Block End Hash"];

const FetchEra: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
	const [eraIndex, setEraIndex] = useState<number>(0);
	const [lastEraIndex, setLastEraIndex] = useState<number>(0);
	const [eras, setEras] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const { trnApi } = useTrnApi();
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const loadLastEraIndex = async () => {
			const lastIndex = await getData("lastEraIndex");
			setLastEraIndex(lastIndex || -1);
			setEraIndex((lastIndex || -1) + 1);
		};

		loadLastEraIndex();
	}, []);

	const handleEraIndexChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setEraIndex(Number(event.target.value));
	};

	const handleQuery = async () => {
		setLoading(true);
		const data = await fetchEraPaidEvents(trnApi);
		const filteredData = data.filter((era) => era.eraIndex >= eraIndex);
		await saveData("eras", filteredData);
		await saveData("lastEraIndex", filteredData[filteredData.length - 1].eraIndex);
		setEras(filteredData);
		setLoading(false);
	};

	const handleChangePage = (event: unknown, newPage: number) => {
		setPage(newPage);
	};

	const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};

	const handleNext = () => {
		onComplete();
	};

	return (
		<Box padding={4}>
			<Typography variant="h4" gutterBottom>
				Fetch Eras
			</Typography>
			<Box display="flex" alignItems="center" gap={2}>
				<TextField
					label="Era Index"
					type="number"
					value={eraIndex}
					onChange={handleEraIndexChange}
				/>
				<LoadingButton loading={loading} variant="contained" onClick={handleQuery}>
					Query
				</LoadingButton>
			</Box>
			{eras.length > 0 && (
				<Box>
					<Button
						variant="contained"
						onClick={() => exportToCsv(eras, "0_era_block_ranges.csv", eraHeader)}
						sx={{ margin: 2 }}
					>
						Export as CSV
					</Button>
					<Table>
						<TableHead>
							<TableRow>
								{eraHeader.map((key) => (
									<TableCell key={key}>{key}</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{eras
								.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
								.map((row, index) => (
									<TableRow key={index}>
										{Object.values(row).map((value, i) => (
											<TableCell key={i}>{value as string}</TableCell>
										))}
									</TableRow>
								))}
						</TableBody>
					</Table>
					<TablePagination
						component="div"
						count={eras.length}
						page={page}
						onPageChange={handleChangePage}
						rowsPerPage={rowsPerPage}
						onRowsPerPageChange={handleChangeRowsPerPage}
					/>
					<Button variant="contained" onClick={handleNext} sx={{ marginTop: 2 }}>
						Next
					</Button>
				</Box>
			)}
		</Box>
	);
};

export default FetchEra;
