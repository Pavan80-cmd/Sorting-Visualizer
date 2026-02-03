let array = [];
let isSorting = false;

const container = document.getElementById("array-container");
const speedSlider = document.getElementById("speedSlider");

const delay = () => new Promise(res =>
    setTimeout(res, 101 - speedSlider.value)
);

function disableButtons(state) {
    document.querySelectorAll("button").forEach(btn => btn.disabled = state);
}

function resetArray() {
    if (isSorting) return;
    array = [];
    container.innerHTML = "";

    for (let i = 0; i < 50; i++) {
        let value = Math.floor(Math.random() * 350) + 20;
        array.push(value);

        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        container.appendChild(bar);
    }
}

async function bubbleSort() {
    isSorting = true;
    disableButtons(true);
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            bars[j].style.background = "#ffd54f";
            bars[j + 1].style.background = "#ffd54f";
            await delay();

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                bars[j].style.height = `${array[j]}px`;
                bars[j + 1].style.height = `${array[j + 1]}px`;
            }

            bars[j].style.background = "#00c8ff";
            bars[j + 1].style.background = "#00c8ff";
        }
    }

    disableButtons(false);
    isSorting = false;
}

async function insertionSort() {
    isSorting = true;
    disableButtons(true);
    const bars = document.getElementsByClassName("bar");

    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            bars[j].style.background = "#ffd54f";
            array[j + 1] = array[j];
            bars[j + 1].style.height = `${array[j + 1]}px`;
            await delay();
            bars[j].style.background = "#00c8ff";
            j--;
        }
        array[j + 1] = key;
        bars[j + 1].style.height = `${key}px`;
    }

    disableButtons(false);
    isSorting = false;
}

async function selectionSort() {
    isSorting = true;
    disableButtons(true);
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        let minIdx = i;
        bars[minIdx].style.background = "#b388ff";

        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.background = "#ffd54f";
            await delay();

            if (array[j] < array[minIdx]) {
                bars[minIdx].style.background = "#00c8ff";
                minIdx = j;
                bars[minIdx].style.background = "#b388ff";
            } else {
                bars[j].style.background = "#00c8ff";
            }
        }

        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        bars[i].style.height = `${array[i]}px`;
        bars[minIdx].style.height = `${array[minIdx]}px`;
        bars[minIdx].style.background = "#00c8ff";
    }

    disableButtons(false);
    isSorting = false;
}

/* -------- MERGE SORT -------- */
async function mergeSortStart() {
    isSorting = true;
    disableButtons(true);
    await mergeSort(0, array.length - 1);
    disableButtons(false);
    isSorting = false;
}

async function mergeSort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    await mergeSort(l, m);
    await mergeSort(m + 1, r);
    await merge(l, m, r);
}

async function merge(l, m, r) {
    const bars = document.getElementsByClassName("bar");
    const left = array.slice(l, m + 1);
    const right = array.slice(m + 1, r + 1);

    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
        array[k] = left[i] <= right[j] ? left[i++] : right[j++];
        bars[k].style.height = `${array[k]}px`;
        bars[k].style.background = "#00ff96";
        await delay();
        bars[k].style.background = "#00c8ff";
        k++;
    }

    while (i < left.length) {
        array[k] = left[i++];
        bars[k].style.height = `${array[k]}px`;
        k++;
    }

    while (j < right.length) {
        array[k] = right[j++];
        bars[k].style.height = `${array[k]}px`;
        k++;
    }
}

/* -------- QUICK SORT -------- */
async function quickSortStart() {
    isSorting = true;
    disableButtons(true);
    await quickSort(0, array.length - 1);
    disableButtons(false);
    isSorting = false;
}

async function quickSort(low, high) {
    if (low < high) {
        const pi = await partition(low, high);
        await quickSort(low, pi - 1);
        await quickSort(pi + 1, high);
    }
}

async function partition(low, high) {
    const bars = document.getElementsByClassName("bar");
    const pivot = array[high];
    bars[high].style.background = "#b388ff";
    let i = low - 1;

    for (let j = low; j < high; j++) {
        bars[j].style.background = "#ffd54f";
        await delay();

        if (array[j] < pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
            bars[i].style.height = `${array[i]}px`;
            bars[j].style.height = `${array[j]}px`;
        }

        bars[j].style.background = "#00c8ff";
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    bars[i + 1].style.height = `${array[i + 1]}px`;
    bars[high].style.background = "#00c8ff";
    return i + 1;
}

resetArray();
