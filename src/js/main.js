const prevStage = document.querySelector('.stages__prev');
const nextStage = document.querySelector('.stages__next');
const stagesContent = document.querySelector('.tournament__stages--list');

let stageShift = 0;

function updateButtonsState() {
	// Если в начале — дизейблим prev
	if (stageShift === 0) {
		prevStage.classList.add('stages__btn--disabled');
	} else {
		prevStage.classList.remove('stages__btn--disabled');
	}

	// Если в конце (например, последний — 4)
	if (stageShift === 4) {
		nextStage.classList.add('stages__btn--disabled');
	} else {
		nextStage.classList.remove('stages__btn--disabled');
	}
}

function prevStageSlide() {
	if (stageShift > 0) {
		stageShift--;
		let num = stageShift * 100;
		stagesContent.style.transform = `translateX(-${num}%)`;

		// Active button style
		let stagesBtnActive = document.querySelector('.stages__slide-btn_active');
		let prevBtn = stagesBtnActive.previousElementSibling;
		if (prevBtn) {
			stagesBtnActive.classList.remove('stages__slide-btn_active');
			prevBtn.classList.add('stages__slide-btn_active');
		}

		updateButtonsState();
	}
}

function nextStageSlide() {
	if (stageShift < 4) {
		stageShift++;
		let num = stageShift * 100;
		stagesContent.style.transform = `translateX(-${num}%)`;

		// Active button style
		let stagesBtnActive = document.querySelector('.stages__slide-btn_active');
		let nextBtn = stagesBtnActive.nextElementSibling;
		if (nextBtn) {
			stagesBtnActive.classList.remove('stages__slide-btn_active');
			nextBtn.classList.add('stages__slide-btn_active');
		}

		updateButtonsState();
	}
}

prevStage.addEventListener('click', prevStageSlide);
nextStage.addEventListener('click', nextStageSlide);

// Инициализация состояния кнопок при загрузке
updateButtonsState();




const prevMember = document.querySelector('.participants__prev');
const nextMember = document.querySelector('.participants__next');
const currentCount = document.querySelector('.participants__curr-count');
const maxCount = document.querySelector('.participants__max-count');
const sliderContent = document.querySelector('.participants__list');

let memberShift = 0;

function resetSlides() {
	let winWidth = window.innerWidth;

	if (winWidth < 768) {
		maxCount.textContent = '6';
	} else if (winWidth >= 768 && winWidth < 1200) {
		sliderContent.style.transform = `translateX(0)`;
		memberShift = 0;
		maxCount.textContent = '3';
	} else {
		sliderContent.style.transform = `translateX(0)`;
		memberShift = 0;
		maxCount.textContent = '2';
	}
}

window.addEventListener('resize', resetSlides);
resetSlides();

function prevSlide(n) {
	const lastIndex = n - 1;
	if (memberShift === 0) {
		memberShift = lastIndex;
	} else if (memberShift <= lastIndex && memberShift != 0) {
		memberShift--;
	}
	let num = memberShift * 100;
	sliderContent.style.transform = `translateX(-${num}%)`;
	currentCount.textContent = memberShift + 1;
}

function nextSlide(n) {
	if (memberShift <= n - 1) {
		memberShift++;
		let num = memberShift * 100;
		sliderContent.style.transform = `translateX(-${num}%)`;
		currentCount.textContent = memberShift + 1;
	} else if (memberShift === n) {
		memberShift = 0;
		sliderContent.style.transform = `translateX(0)`;
		currentCount.textContent = memberShift + 1;
	}
}

function prevMembers() {
	let winWidth = window.innerWidth;
	let n;
	if (winWidth < 768) {
		n = 6;
	} else if (winWidth >= 768 && winWidth < 1200) {
		n = 3;
	} else {
		n = 2;
	}
	prevSlide(n);
}
prevMember.addEventListener('click', prevMembers);

function nextMembers() {
	let winWidth = window.innerWidth;
	let n;
	if (winWidth < 768) {
		n = 5;
	} else if (winWidth >= 768 && winWidth < 1200) {
		n = 2;
	} else {
		n = 1;
	}
	nextSlide(n);
}
nextMember.addEventListener('click', nextMembers);


let i = 1;
let userIsInteracting = false;
let interactionTimeout;

function resetUserInteraction() {
	userIsInteracting = false;
}

function sliderLoop() {
	setInterval(() => {
		if (!userIsInteracting) {
			if (i <= 6) {
				i++;
				nextMembers();
			} else {
				i = 1;
			}
		}
	}, 4000);
}

prevMember.addEventListener('click', () => {
	userIsInteracting = true;
	clearTimeout(interactionTimeout);
	interactionTimeout = setTimeout(resetUserInteraction, 3000);
});

nextMember.addEventListener('click', () => {
	userIsInteracting = true;
	clearTimeout(interactionTimeout);
	interactionTimeout = setTimeout(resetUserInteraction, 3000);
});

sliderLoop();




function cloneRunningLine() {
	document.addEventListener('DOMContentLoaded', () => {
		const original = document.querySelector('.running-line');
		const footer = document.querySelector('.footer');
		if (original && footer) {
			const clone = original.cloneNode(true);
			footer.parentNode.insertBefore(clone, footer);
			clone.classList.add('bottom');
		}
	});
}
cloneRunningLine()

const controls = document.querySelector('.participants__controls');
const participantsList = document.querySelector('.participants__list');

function moveControls() {
	if (window.innerWidth <= 768) {
		// Мобильная версия
		if (!participantsList.contains(controls)) {
			participantsList.after(controls);
		}
	} else {
		// Десктопная версия
		const header = document.querySelector('.participants__header');
		if (!header.contains(controls)) {
			header.appendChild(controls);
		}
	}
}

window.addEventListener('resize', moveControls);
moveControls(); // вызов при загрузке





