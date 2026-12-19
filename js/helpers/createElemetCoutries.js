/** @format */

export const createElemetCoutries = (
	flagsBoxElement,
	createBoxCoutry,
	name,
	population,
	region,
	capital,
	flag,
	alt,
) => {
	const countryBoxElement = document.createElement('li');
	countryBoxElement.classList.add('flag-box');

	const imgBoxElement = document.createElement('div');
	imgBoxElement.classList.add('img-box');

	const imgElement = document.createElement('img');
	imgElement.src = flag;
	imgElement.alt = alt;

	imgBoxElement.appendChild(imgElement);
	// Koniec obrazka

	const nameElement = document.createElement('h2');
	nameElement.textContent = name;

	// koniec nazwy

	const populationBoxElement = createBoxCoutry(`Population: ${population}`);
	const regionBoxElement = createBoxCoutry(`Region: ${region}`);
	const capitalBoxElement = createBoxCoutry(`Capital: ${capital}`);

	const textBoxElement = document.createElement('div');
	textBoxElement.classList.add('text-box');

	textBoxElement.append(populationBoxElement, regionBoxElement, capitalBoxElement);

	countryBoxElement.append(imgBoxElement, nameElement, textBoxElement);

	flagsBoxElement.appendChild(countryBoxElement);
};
