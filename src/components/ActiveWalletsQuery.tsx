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
import LoadingButton from "@mui/lab/LoadingButton";
import { saveData, getData } from "../utils/indexedDB";
import { exportToCsv } from "../utils/csvExport";
import { fetchActiveWallets } from "@/service/fetchActiveWallets";

const activeWalletsHeader = [
	"Era Index",
	"From Block",
	"To Block",
	"Active Wallets",
	"Transactions",
];

const ActiveWalletsQuery: React.FC<{
	onComplete: () => void;
}> = ({ onComplete }) => {
	const [walletData, setWalletData] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const [loading, setLoading] = useState(false);

	const handleQuery = async () => {
		setLoading(true);
		const data = await fetchActiveWallets();
		await saveData("activeWallets", data);
		setWalletData(data);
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
				Fetch Active Wallets
			</Typography>
			<LoadingButton loading={loading} variant="contained" onClick={handleQuery}>
				Query
			</LoadingButton>
			{walletData.length > 0 && (
				<Box>
					<Button
						variant="contained"
						onClick={() => exportToCsv(walletData, "1_era_active_wallets.csv", activeWalletsHeader)}
						sx={{ margin: 2 }}
					>
						Export as CSV
					</Button>
					<Table>
						<TableHead>
							<TableRow>
								{activeWalletsHeader.map((key) => (
									<TableCell key={key}>{key}</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{walletData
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
						count={walletData.length}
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

export default ActiveWalletsQuery;
