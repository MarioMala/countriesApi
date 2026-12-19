/** @format */

const API_URL_ALL = 'https://api.restcountries.com/countries/v5';
const API_KEY = 'rc_live_0279a7e4bf3346eba6228adde04af72b'

const getData = async (URL) => {
	const response = await fetch(URL, {
		headers: { Authorization: `Bearer ${API_KEY}` },
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const json = await response.json();
	return json.data.objects;
};
	

export const countries = await getData(API_URL_ALL);

