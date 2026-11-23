import './fonts/ys-display/fonts.css'
import './style.css'

import {data as sourceData} from "./data/dataset_1.js";

import {initData} from "./data.js";
import {processFormData} from "./lib/utils.js";

import {initTable} from "./components/table.js";
import {initPagination} from "./components/pagination.js"
import {initSorting} from "./components/sorting.js"
import {initFiltering} from "./components/filtering.js"
import {initSearching} from "./components/searching.js"
// @todo: подключение


// Исходные данные используемые в render()


/**
 * Сбор и обработка полей из таблицы
 * @returns {Object}
 */
function collectState() {
    const state = processFormData(new FormData(sampleTable.container));
    const rowsPerPage = parseInt(state.rowsPerPage);    // приведём количество страниц к числу
    const page = parseInt(state.page ?? 1);
    return {
        ...state,
        rowsPerPage,
        page
    };
}

/**
 * Перерисовка состояния таблицы при любых изменениях
 * @param {HTMLButtonElement?} action
 */
async function render(action) {
       let state = collectState(); // состояние полей из таблицы
    let query = {}; // копируем для последующего изменения
    // @todo: использование
    /*result = applyFiltering(result, state, action);
    result = applySearching(result, state, action);

    // 3. Сортировка
    result = applySorting(result, state, action);
    result = applyPagination(result, state, action);*/
    query = applyFiltering(query, state, action); // result заменяем на query
    query = applySearching(query, state, action);
    query = applySorting(query, state, action);
    query = applyPagination(query, state, action); // обновляем query
    
    
const { total, items } = await api.getRecords(query);
updatePagination(total, {
    page: query.page || 1,
    limit: query.limit || 10
});
sampleTable.render(items);


}
const api = initData(sourceData);
const sampleTable = initTable({
    tableTemplate: 'table',
    rowTemplate: 'row',
    before: ['search','header', 'filter'],
    after: ['pagination']
}, render);

// @todo: инициализация

const {applyPagination, updatePagination} = initPagination(
    {
        pages: sampleTable.pagination.elements.pages,
        fromRow: sampleTable.pagination.elements.fromRow,
        toRow: sampleTable.pagination.elements.toRow,
        totalRows: sampleTable.pagination.elements.totalRows
    },
    (el, page, isCurrent) => {
        const input = el.querySelector('input');
        const label = el.querySelector('span');
        input.value = page;
        input.checked = isCurrent;
        label.textContent = page;
        return el;
    }
);

//@todo 2 инициализация
const applySorting = initSorting([        // Нам нужно передать сюда массив элементов, которые вызывают сортировку, чтобы изменять их визуальное представление
    sampleTable.header.elements.sortByDate,
    sampleTable.header.elements.sortByTotal
]);
const {applyFiltering, updateIndexes} = initFiltering(sampleTable.filter.elements);

const applySearching = initSearching('search');

const appRoot = document.querySelector('#app');
appRoot.appendChild(sampleTable.container);
async function init() {
    const indexes = await api.getIndexes();

    updateIndexes(sampleTable.filter.elements, {
        searchBySeller: indexes.sellers
    });
}
init().then(render);
