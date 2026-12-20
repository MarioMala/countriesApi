/** @format */

import { createBoxCoutry } from './helpers/createBoxCoutry.js';
import { createElemetCoutries } from './helpers/createElemetCoutries.js';
import { countries } from './api/data.js';

const inputElement = document.querySelector('.input-text');
const selectElement = document.querySelector('.select-region');
const flagsBoxElement = document.querySelector('.countries');

countries.map(country => {
	const nazwa = country.names.common;
	const population = country.population;
	const region = country.region;
	const capital = country.capitals?.[0]?.name && 'Brak stolicy';
	const flag = country.flag.url_png;
	const alt = country.flag.description;

	createElemetCoutries(flagsBoxElement, createBoxCoutry, nazwa, population, region, capital, flag, alt);
});

selectElement.addEventListener('change', e => {
	const selectedCountries = countries.filter(
		country => country.region.toLowerCase() === e.target.value.toLowerCase(),
	);

	flagsBoxElement.innerHTML = '';

	selectedCountries.map(country => {
		const nazwa = country.names.common;
		const population = country.population;
		const region = country.region;
		const capital = country.capitals?.[0]?.name ?? 'Brak stolicy';
		const flag = country.flag.url_png;
		const alt = country.flag.description;

		createElemetCoutries(flagsBoxElement, createBoxCoutry, nazwa, population, region, capital, flag, alt);
	});
});
