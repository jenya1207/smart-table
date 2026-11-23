export function initFiltering(elements) {
    const updateIndexes = (elements, indexes) => {
        Object.keys(indexes).forEach((elementName) => {
            elements[elementName].append(...Object.values(indexes[elementName]).map(name => {
                const el = document.createElement('option');
                el.textContent = name;
                el.value = name;
                return el;
            }));
        });
    };

    const applyFiltering = (query, state, action) => {
        const cleanQuery = Object.assign({}, query);

        // Удаляем старые параметры фильтра
        Object.keys(cleanQuery).forEach(k => {
            if (k.startsWith('filter[')) delete cleanQuery[k];
        });

        // Обработка сброса
        if (action && action.name === 'reset') {
            Object.values(elements).forEach(el => {
                if (el && ['INPUT', 'SELECT'].includes(el.tagName)) el.value = '';
            });
            return cleanQuery;
        }

        // Сбор новых фильтров
        Object.values(elements).forEach(el => {
            if (el && ['INPUT', 'SELECT'].includes(el.tagName) && el.value) {
                cleanQuery[`filter[${el.name}]`] = el.value;
            }
        });

        return cleanQuery;
    };

    return {
        updateIndexes,
        applyFiltering
    };
}