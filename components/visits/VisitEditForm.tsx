import { useEffect, useState } from "react";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { ThemedText } from "../ThemedText";
import dayjs from "dayjs";
import { ThemedBlock } from "../ThemedBlock";
import { VisitEntity } from "@/database/visitsDAF";
import { Calendar } from "react-native-calendars";

interface Props {
	visit?: VisitEntity;
	onCancel: () => void;
	onSave: (startDate: Date, endDate?: Date) => void;
}

export default function VisitEditForm(props: Props) {
	const [startDate, setStartDate] = useState<Date | undefined>(
		props.visit ? new Date(props.visit.startDate) : undefined,
	);
	const [endDate, setEndDate] = useState<Date | undefined>(
		props.visit?.endDate ? new Date(props.visit.endDate) : undefined,
	);
	const [daysCount, setDaysCount] = useState<number | undefined>(undefined);

	const [dateUnderEdit, setDateUnderEdit] = useState<
		"start" | "end" | undefined
	>();

	useEffect(() => {
		if (startDate && endDate) {
			setDaysCount(dayjs(endDate).diff(dayjs(startDate), "day") + 1);
		}
	}, [startDate, endDate]);

	const deriveDateForEditing = (): Date => {
		const date = dateUnderEdit === "start" ? startDate : endDate;
		return date ? date : new Date();
	};

	const updateDate = (date: Date) => {
		if (dateUnderEdit === "start") {
			setStartDate(date);
		} else {
			setEndDate(date);
		}
		setDateUnderEdit(undefined);
	};

	const saveVisit = () => {
		if (startDate === undefined) {
			Alert.alert("Дату заїзду потрібно обов'язково вказати!");
			return;
		}
		props.onSave(startDate, endDate);
	};

	return (
		<>
			<ThemedBlock style={styles.container}>
				<View style={styles.column}>
					<ThemedText type="subtitle">виберіть одну-дві дати</ThemedText>
					<ThemedText type="subtitle">у будь-якому порядку</ThemedText>
					<Calendar
						// Handler which gets executed on day press. Default = undefined
						onDayPress={(day) => {
							console.log("selected day", day);
						}}
						// Month format in calendar title. Formatting values: http://arshaw.com/xdate/#Formatting
						//   monthFormat={'yyyy MM'}

						//   hideExtraDays={true}
						// If hideArrows = false and hideExtraDays = false do not switch month when tapping on greyed out
						// day from another month that is visible in calendar page. Default = false
						//   disableMonthChange={true}
						// If firstDay=1 week starts from Monday. Note that dayNames and dayNamesShort should still start from Sunday
						firstDay={1}
						// Hide day names. Default = false
						//   hideDayNames={true}
						// Replace default month and year title with custom one. the function receive a date as parameter
						//   renderHeader={date => {
						//     /*Return JSX*/
						//   }}
						// Enable the option to swipe between months. Default = false
						enableSwipeMonths={true}
						markingType={"period"}
						markedDates={{
							// "2025-11-22": { startingDay: true, color: "green" },
							// "2025-11-23": {
							// 	selected: true,
							// 	endingDay: true,
							// 	color: "green",
							// 	textColor: "gray",
							// },
							"2025-11-04": {
								startingDay: true,
								color: "orange",
							},
							"2025-11-19": { color: "orange" },
							"2025-11-20": { color: "orange", endingDay: true },
						}}
					/>
				</View>
				<View style={styles.row}>
					<Pressable
						style={styles.dateWrapper}
						// onPress={() => setDateUnderEdit("start")}
					>
						<ThemedText type="defaultSemiBold">заїзд</ThemedText>
						<ThemedText type="subtitle">
							{startDate ? startDate.toLocaleDateString("uk") : "вибрати..."}
						</ThemedText>
					</Pressable>
					<Pressable
						style={styles.dateWrapper}
						// onPress={() => setDateUnderEdit("end")}
					>
						<ThemedText type="defaultSemiBold">виїзд</ThemedText>
						<ThemedText type="subtitle">
							{endDate ? endDate.toLocaleDateString("uk") : "вибрати..."}
						</ThemedText>
					</Pressable>
				</View>
				<View style={styles.row}>
					<Pressable onPress={props.onCancel}>
						<ThemedText type="defaultSemiBold">скасувати</ThemedText>
					</Pressable>
					<Pressable onPress={saveVisit}>
						<ThemedText type="defaultSemiBold">
							{endDate
								? `зберегти на ${daysCount} днів`
								: "зберегти як триваючий"}
						</ThemedText>
					</Pressable>
				</View>
			</ThemedBlock>

			{/* <DatePicker
				modal
				open={dateUnderEdit !== undefined}
				date={deriveDateForEditing()}
				mode="date"
				locale="uk"
				title={dateUnderEdit === "start" ? "Дата заїзду" : "Дата виїзду"}
				confirmText={"Далі"}
				cancelText={"Скасувати"}
				onConfirm={updateDate}
				onCancel={() => {
					setDateUnderEdit(undefined);
				}}
			/> */}
		</>
	);
}

const styles = StyleSheet.create({
	container: {
		borderRadius: 9,
		paddingBottom: 12,
	},
	column: {
		flexDirection: "column",
		alignItems: "center",
		paddingTop: 16,
		gap: 16,
	},
	row: {
		width: "100%",
		flexDirection: "row",
		justifyContent: "space-evenly",
		paddingTop: 16,
	},
	dateWrapper: {
		flex: 3,
		justifyContent: "space-between",
		alignItems: "center",
	},
});
