"use client";
import React, { useState } from "react";
import { Box, Button, Step, StepLabel, Stepper, Typography } from "@mui/material";
import FetchEra from "./FetchEra";
import SelectEraRange from "./SelectEraRange";
import ActiveWalletsQuery from "./ActiveWalletsQuery";
import TransferVolumeQuery from "./TransferVolumeQuery";
import StakingVolumeQuery from "./StakingVolumeQuery";
import ERC20BridgeVolumeQuery from "./ERC20BridgeVolumeQuery";
import ERC721BridgeVolumeQuery from "./ERC721BridgeVolumeQuery";
import NFTMintVolumeQuery from "./NFTMintVolumeQuery";

const steps = [
	"Fetch all era",
	"Select era range",
	"Fetch active wallets",
	"Fetch transfer volume",
	"Fetch staking volume",
	"Fetch ERC20 bridge volume",
	"Fetch ERC721 bridge volume",
	"Fetch NFT mint volume",
];

const StepperComponent: React.FC = () => {
	const [activeStep, setActiveStep] = useState(0);
	const [startEra, setStartEra] = useState<number>(0);
	const [endEra, setEndEra] = useState<number>(0);

	const handleNext = () => {
		setActiveStep((prevActiveStep) => prevActiveStep + 1);
	};

	const handleBack = () => {
		setActiveStep((prevActiveStep) => prevActiveStep - 1);
	};

	const handleSelectEraRange = (start: number, end: number) => {
		setStartEra(start);
		setEndEra(end);
		handleNext();
	};

	const getStepContent = (stepIndex: number) => {
		switch (stepIndex) {
			case 0:
				return <FetchEra onComplete={handleNext} />;
			case 1:
				return <SelectEraRange onComplete={handleSelectEraRange} />;
			case 2:
				return <ActiveWalletsQuery onComplete={handleNext} />;
			case 3:
				return <TransferVolumeQuery onComplete={handleNext} />;
			case 4:
				return <StakingVolumeQuery onComplete={handleNext} />;
			case 5:
				return <ERC20BridgeVolumeQuery onComplete={handleNext} />;
			case 6:
				return <ERC721BridgeVolumeQuery onComplete={handleNext} />;
			case 7:
				return <NFTMintVolumeQuery onComplete={handleNext} />;
			default:
				return "Unknown stepIndex";
		}
	};

	return (
		<Box sx={{ width: "100%" }}>
			<Stepper activeStep={activeStep}>
				{steps.map((label, index) => (
					<Step key={index}>
						<StepLabel>{label}</StepLabel>
					</Step>
				))}
			</Stepper>
			<Box sx={{ mt: 2 }}>
				{activeStep === steps.length ? (
					<Typography>All steps completed</Typography>
				) : (
					<Box>
						{getStepContent(activeStep)}
						<Box sx={{ mt: 2 }}>
							<Button disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
								Back
							</Button>
							{activeStep === steps.length - 1 && (
								<Button variant="contained" onClick={handleNext}>
									Finish
								</Button>
							)}
						</Box>
					</Box>
				)}
			</Box>
		</Box>
	);
};

export default StepperComponent;
