export const exportToCsv = (data: any[], filename: string, header?: string[]) => {
	let csvContent;
	if (header) {
		csvContent = [header.join(","), ...data.map((row) => Object.values(row).join(","))].join("\n");
	} else {
		csvContent = data.map((row) => Object.values(row).join(",")).join("\n");
	}

	const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
	const link = document.createElement("a");
	link.href = URL.createObjectURL(blob);
	link.download = filename;
	link.click();
};
