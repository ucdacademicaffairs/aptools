'use strict';

const appointmentStart = document.getElementById('appointment-start');
const noticeRule = document.getElementById('notice-rule');
const extensions = document.getElementById('extensions');
const includeMidYear = document.getElementById('include-mid-year');
const resultsPrompt = document.getElementById('results-prompt');
const noticeResults = document.getElementById('notice-results');
const originalDate = document.getElementById('original-date');
const adjustedDate = document.getElementById('adjusted-date');
const midYearResult = document.getElementById('mid-year-result');
const midYearDate = document.getElementById('mid-year-date');
const calculationDetails = document.getElementById('calculation-details');
const calculationSteps = document.getElementById('calculation-steps');
const dateFormat = new Intl.DateTimeFormat('en-US', {
	month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});

// Match Excel DATE rollover for out-of-range months and days.
function shiftDate(date, { years = 0, months = 0, days = 0 }) {
	const shifted = new Date(date);
	shifted.setUTCFullYear(
		date.getUTCFullYear() + years,
		date.getUTCMonth() + months,
		date.getUTCDate() + days
	);
	return shifted;
}

function showDate(element, date) {
	element.textContent = dateFormat.format(date);
	element.dateTime = date.toISOString().split('T')[0];
}

function showStep(label, date) {
	const row = document.createElement('div');
	const name = document.createElement('dt');
	const value = document.createElement('dd');
	name.textContent = label;
	value.textContent = dateFormat.format(date);
	row.append(name, value);
	calculationSteps.append(row);
}

function renderDates() {
	const start = appointmentStart.valueAsDate;
	const valid = Boolean(start && appointmentStart.validity.valid);
	resultsPrompt.hidden = valid;
	noticeResults.hidden = !valid;
	calculationDetails.hidden = !valid;
	if (!valid) return;

	const oneYearNotice = noticeRule.value === 'one-year';
	const extensionCount = Number(extensions.value);
	const original = oneYearNotice
		? shiftDate(start, { years: 7, days: -1 })
		: shiftDate(start, { years: 8, days: -61 });
	showDate(originalDate, original);

	calculationSteps.replaceChildren();
	showStep('Appointment Start Date', start);
	showStep(oneYearNotice ? 'Seventh anniversary minus 1 day' : 'Eighth anniversary minus 61 days', original);

	let adjusted = original;
	for (let index = 0; index < extensionCount; index += 1) {
		adjusted = shiftDate(adjusted, { years: 1 });
		showStep(index === 0 ? 'First extension adds 1 year' : 'Second extension adds 1 year', adjusted);
	}
	showDate(adjustedDate, adjusted);

	midYearResult.hidden = !includeMidYear.checked;
	if (includeMidYear.checked) {
		const deadline = oneYearNotice
			? shiftDate(start, { years: 7 + extensionCount, months: -8 })
			: shiftDate(adjusted, { months: -8 });
		showDate(midYearDate, deadline);
		showStep(oneYearNotice
			? 'Seventh anniversary plus extensions, minus 8 months'
			: 'Adjusted notice date minus 8 months', deadline);
	}
}

appointmentStart.addEventListener('input', renderDates);
[noticeRule, extensions, includeMidYear].forEach(control => control.addEventListener('change', renderDates));
renderDates();
