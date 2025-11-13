"use client";
import React, { useState, useEffect } from "react";
import {
	Box,
	Typography,
	Button,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	TablePagination,
} from "@mui/material";
import { saveData, getData } from "../utils/indexedDB";
import { exportToCsv } from "../utils/csvExport";
import { fetchERC20BridgeVolume } from "@/service/fetchERC20BridgeVolume";
import { LoadingButton } from "@mui/lab";

const erc20BridgeVolumeHeader = [
	"Era Index",
	"From Block",
	"To Block",
	"Total Bridged XRP",
	"Total Bridged ETH",
	"Total Bridged ASTO",
];

const ERC20BridgeVolumeQuery: React.FC<{
	onComplete: () => void;
}> = ({ onComplete }) => {
	const [bridgeData, setBridgeData] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const [loading, setLoading] = useState(false);

	const handleQuery = async () => {
		setLoading(true);
		const data = await fetchERC20BridgeVolume();
		await saveData("erc20BridgeVolume", data);
		setBridgeData(data);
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
				Fetch ERC20 Bridge Volume
			</Typography>
			<LoadingButton loading={loading} variant="contained" onClick={handleQuery}>
				Query
			</LoadingButton>
			{bridgeData.length > 0 && (
				<Box>
					<Button
						variant="contained"
						onClick={() =>
							exportToCsv(bridgeData, "4_era_erc20_bridge_volume.csv", erc20BridgeVolumeHeader)
						}
						sx={{ margin: 2 }}
					>
						Export as CSV
					</Button>
					<Table>
						<TableHead>
							<TableRow>
								{erc20BridgeVolumeHeader.map((key) => (
									<TableCell key={key}>{key}</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{bridgeData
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
						count={bridgeData.length}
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

export default ERC20BridgeVolumeQuery;
