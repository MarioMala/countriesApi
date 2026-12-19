/** @format */

export const createBoxCoutry = (name, data) => {
	const populationElement = document.createElement('span');
	populationElement.textContent = name;
	const populationDataElement = document.createElement('p');
	populationDataElement.textContent = data;

	const textBoxElement = document.createElement('div');
	textBoxElement.classList.add('fn-box');

	textBoxElement.append(populationElement, populationDataElement);

	return textBoxElement;
};
