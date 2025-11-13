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
import { saveData } from "../utils/indexedDB";
import { exportToCsv } from "../utils/csvExport";
import { fetchStakingVolume } from "@/service/fetchStakingVolume";
import { useTrnApi } from "@/providers/TrnProvider";
import { LoadingButton } from "@mui/lab";

const stakingVolumeHeader = ["Era Index", "From Block", "To Block", "Total Stake", "Total Stakers"];

const StakingVolumeQuery: React.FC<{
	onComplete: () => void;
}> = ({ onComplete }) => {
	const [stakingData, setStakingData] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const { trnApi } = useTrnApi();
	const [loading, setLoading] = useState(false);

	const handleQuery = async () => {
		setLoading(true);
		const data = await fetchStakingVolume(trnApi);
		await saveData("stakingVolume", data);
		setStakingData(data);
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
				Fetch Staking Volume
			</Typography>
			<LoadingButton loading={loading} variant="contained" onClick={handleQuery}>
				Query
			</LoadingButton>
			{stakingData.length > 0 && (
				<Box>
					<Button
						variant="contained"
						onClick={() =>
							exportToCsv(stakingData, "3_era_staking_volume.csv", stakingVolumeHeader)
						}
						sx={{ margin: 2 }}
					>
						Export as CSV
					</Button>
					<Table>
						<TableHead>
							<TableRow>
								{stakingVolumeHeader.map((key) => (
									<TableCell key={key}>{key}</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{stakingData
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
						count={stakingData.length}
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

export default StakingVolumeQuery;
