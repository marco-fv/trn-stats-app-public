import React, { useState } from "react";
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
import { fetchNFTMintVolume } from "@/service/fetchNFTMintVolume";
import { LoadingButton } from "@mui/lab";

const nftMintVolumeHeaders = [
	"Era Index",
	"From Block",
	"To Block",
	"Total Minted Collection",
	"Total Mint NFTs",
];

const NFTMintVolumeQuery: React.FC<{
	onComplete: () => void;
}> = ({ onComplete }) => {
	const [mintData, setMintData] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const [loading, setLoading] = useState(false);

	const handleQuery = async () => {
		setLoading(true);
		const data = await fetchNFTMintVolume();
		await saveData("nftMintVolume", data);
		setMintData(data);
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
				Fetch NFT Mint Volume
			</Typography>
			<LoadingButton loading={loading} variant="contained" onClick={handleQuery}>
				Query
			</LoadingButton>
			{mintData.length > 0 && (
				<Box>
					<Button
						variant="contained"
						onClick={() => exportToCsv(mintData, "6_era_nft_mint_volume.csv", nftMintVolumeHeaders)}
						sx={{ margin: 2 }}
					>
						Export as CSV
					</Button>
					<Table>
						<TableHead>
							<TableRow>
								{nftMintVolumeHeaders.map((key) => (
									<TableCell key={key}>{key}</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							{mintData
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
						count={mintData.length}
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

export default NFTMintVolumeQuery;
