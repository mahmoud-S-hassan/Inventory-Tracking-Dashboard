document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const itemForm = document.getElementById('item-form');
    const itemNameInput = document.getElementById('item-name');
    const itemQuantityInput = document.getElementById('item-quantity');
    const itemPriceInput = document.getElementById('item-price');
    const itemCategorySelect = document.getElementById('item-category-select');
    const itemCategoryNewInput = document.getElementById('item-category-new');
    const inventoryTableBody = document.querySelector('#inventory-table tbody');
    const editModal = document.getElementById('edit-modal');
    const closeModalButton = editModal.querySelector('.close-button');
    const editItemForm = document.getElementById('edit-item-form');
    const editItemIdInput = document.getElementById('edit-item-id');
    const editItemNameInput = document.getElementById('edit-item-name');
    const editItemQuantityInput = document.getElementById('edit-item-quantity');
    const editItemPriceInput = document.getElementById('edit-item-price');
    const editItemCategorySelect = document.getElementById('edit-item-category-select');
    const editItemCategoryNewInput = document.getElementById('edit-item-category-new');

    const languageToggle = document.getElementById('language-toggle');
    const manageCategoriesBtn = document.getElementById('manage-categories-btn');
    const categoryModal = document.getElementById('category-modal');
    const categoryCloseButtons = document.querySelectorAll('.category-close-button');
    const categoryListContainer = document.getElementById('category-list-container');
    const searchInput = document.getElementById('search-input');


    let items = JSON.parse(localStorage.getItem('items')) || [];
    let categories = JSON.parse(localStorage.getItem('categories')) || ['Electronics', 'Books', 'Home Goods'];
    let currentTheme = localStorage.getItem('theme') || 'light';
    let currentLanguage = localStorage.getItem('language') || 'en'; // Default language

    // Category Management functions (moved to top for hoisting)
    const saveCategories = () => {
        localStorage.setItem('categories', JSON.stringify(categories));
    };

    const renderCategoryDropdowns = () => {
        itemCategorySelect.innerHTML = '';
        editItemCategorySelect.innerHTML = '';

        categories.forEach(category => {
            const option1 = document.createElement('option');
            option1.value = category;
            option1.textContent = category;
            itemCategorySelect.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = category;
            option2.textContent = category;
            editItemCategorySelect.appendChild(option2);
        });
    };

    const addCategory = (newCategory) => {
        if (newCategory && !categories.includes(newCategory)) {
            categories.push(newCategory);
            categories.sort(); // Keep categories sorted alphabetically
            saveCategories();
            renderCategoryDropdowns();
            return true;
        }
        return false;
    };

    const renderCategoryList = () => {
        categoryListContainer.innerHTML = '';
        categories.forEach(category => {
            const categoryItemDiv = document.createElement('div');
            categoryItemDiv.classList.add('category-item');
            categoryItemDiv.innerHTML = `
                <span>${category}</span>
                <button class="btn delete-category-btn" data-category="${category}">Delete</button>
            `;
            categoryListContainer.appendChild(categoryItemDiv);
        });
    };

    const deleteCategory = (categoryToDelete) => {
        // Prevent deleting categories that are currently in use by items
        const isCategoryInUse = items.some(item => item.category === categoryToDelete);
        if (isCategoryInUse) {
            alert(translations[currentLanguage].alertCategoryInUse);
            return;
        }

        categories = categories.filter(cat => cat !== categoryToDelete);
        saveCategories();
        renderCategoryDropdowns();
        renderCategoryList(); // Re-render the list in the modal
    };

    // Item Management functions (moved to top for hoisting)
    const saveItems = () => {
        localStorage.setItem('items', JSON.stringify(items));
    };

    const renderItems = (filteredItems = items) => {
        inventoryTableBody.innerHTML = '';
        if (filteredItems.length === 0) {
            inventoryTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">${translations[currentLanguage].noItemsFound}</td></tr>`;
            return;
        }
        filteredItems.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>EGP ${item.price.toFixed(2)}</td>
                <td>${item.category}</td>
                <td class="action-buttons">
                    <button class="btn edit-btn" data-id="${item.id}">${translations[currentLanguage].editButton}</button>
                    <button class="btn delete-btn" data-id="${item.id}">${translations[currentLanguage].deleteButton}</button>
                </td>
            `;
            inventoryTableBody.appendChild(row);
        });
    };

    // Language content
    const translations = {
        en: {
            appName: 'SmartShelf Inventory',
            addItemTitle: 'Add New Item',
            itemNameLabel: 'Item Name',
            quantityLabel: 'Quantity',
            priceLabel: 'Price',
            categoryLabel: 'Category',
            addNewCategoryPlaceholder: 'Or add new category',
            addItemButton: 'Add Item',
            currentInventoryTitle: 'Current Inventory',
            tableItemName: 'Item Name',
            tableQuantity: 'Quantity',
            tablePrice: 'Price (EGP)',
            tableCategory: 'Category',
            tableActions: 'Actions',
            editButton: 'Edit',
            deleteButton: 'Delete',
            editItemTitle: 'Edit Item',
            saveChangesButton: 'Save Changes',
            alertFillDetails: 'Please fill in all item details correctly.',
            manageCategories: 'Manage Categories',
            doneButton: 'Done',
            alertCategoryInUse: 'Cannot delete category: it is currently assigned to one or more items.',
            searchPlaceholder: 'Search by item name or category...',
            noItemsFound: 'No items found.',
        },
        ar: {
            appName: 'إدارة مخزون سمارت شيلف',
            addItemTitle: 'إضافة صنف جديد',
            itemNameLabel: 'اسم الصنف',
            quantityLabel: 'الكمية',
            priceLabel: 'السعر (ج.م)',
            categoryLabel: 'الفئة',
            addNewCategoryPlaceholder: 'أو إضافة فئة جديدة',
            addItemButton: 'إضافة صنف',
            currentInventoryTitle: 'المخزون الحالي',
            tableItemName: 'اسم الصنف',
            tableQuantity: 'الكمية',
            tablePrice: 'السعر (ج.م)',
            tableCategory: 'الفئة',
            tableActions: 'الإجراءات',
            editButton: 'تعديل',
            deleteButton: 'حذف',
            editItemTitle: 'تعديل الصنف',
            saveChangesButton: 'حفظ التغييرات',
            alertFillDetails: 'يرجى ملء جميع تفاصيل الصنف بشكل صحيح.',
            manageCategories: 'إدارة الفئات',
            doneButton: 'تم',
            alertCategoryInUse: 'لا يمكن حذف الفئة: إنها مرتبطة بصنف واحد أو أكثر.',
            searchPlaceholder: 'البحث باسم الصنف أو الفئة...',
            noItemsFound: 'لا توجد أصناف.',
        }
    };

    // Theme Management
    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        currentTheme = theme;
    };

    themeToggle.addEventListener('click', () => {
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
    });

    // Language Management
    const applyLanguage = (lang) => {
        document.documentElement.lang = lang;
        localStorage.setItem('language', lang);
        currentLanguage = lang;
        updateTextContent();
    };

    languageToggle.addEventListener('click', () => {
        const newLanguage = currentLanguage === 'en' ? 'ar' : 'en';
        applyLanguage(newLanguage);
    });

    const updateTextContent = () => {
        const lang = currentLanguage;
        document.querySelector('header h1').textContent = translations[lang].appName;
        document.querySelector('.item-form-card h2').textContent = translations[lang].addItemTitle;
        document.querySelector('label[for="item-name"]').textContent = translations[lang].itemNameLabel;
        document.querySelector('label[for="item-quantity"]').textContent = translations[lang].quantityLabel;
        document.querySelector('label[for="item-price"]').textContent = translations[lang].priceLabel;
        document.querySelector('label[for="item-category"]').textContent = translations[lang].categoryLabel;
        itemCategoryNewInput.placeholder = translations[lang].addNewCategoryPlaceholder;
        document.querySelector('#item-form button[type="submit"]').textContent = translations[lang].addItemButton;
        document.querySelector('.item-list-card h2').textContent = translations[lang].currentInventoryTitle;
        document.querySelector('#inventory-table thead tr th:nth-child(1)').textContent = translations[lang].tableItemName;
        document.querySelector('#inventory-table thead tr th:nth-child(2)').textContent = translations[lang].tableQuantity;
        document.querySelector('#inventory-table thead tr th:nth-child(3)').textContent = translations[lang].tablePrice;
        document.querySelector('#inventory-table thead tr th:nth-child(4)').textContent = translations[lang].tableCategory;
        document.querySelector('#inventory-table thead tr th:nth-child(5)').textContent = translations[lang].tableActions;
        document.querySelector('#edit-modal h2').textContent = translations[lang].editItemTitle;
        document.querySelector('label[for="edit-item-name"]').textContent = translations[lang].itemNameLabel;
        document.querySelector('label[for="edit-item-quantity"]').textContent = translations[lang].quantityLabel;
        document.querySelector('label[for="edit-item-price"]').textContent = translations[lang].priceLabel;
        document.querySelector('label[for="edit-item-category"]').textContent = translations[lang].categoryLabel;
        editItemCategoryNewInput.placeholder = translations[lang].addNewCategoryPlaceholder;
        document.querySelector('#edit-item-form button[type="submit"]').textContent = translations[lang].saveChangesButton;
        document.getElementById('manage-categories-btn').textContent = translations[lang].manageCategories;
        document.querySelector('#category-modal h2').textContent = translations[lang].manageCategories;
        document.querySelector('#category-modal .primary-btn').textContent = translations[lang].doneButton;
        searchInput.placeholder = translations[lang].searchPlaceholder;

        // Re-render items to update edit/delete button text
        renderItems();
        renderCategoryDropdowns(); // Ensure categories are rendered with current language context
    };

    // Initialize theme and language on load
    applyTheme(currentTheme);
    applyLanguage(currentLanguage);

    // Event Listeners for Category Management Modal
    manageCategoriesBtn.addEventListener('click', () => {
        renderCategoryList();
        categoryModal.classList.add('show');
    });

    categoryCloseButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryModal.classList.remove('show');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === categoryModal) {
            categoryModal.classList.remove('show');
        }
    });

    categoryListContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-category-btn')) {
            const categoryToDelete = e.target.dataset.category;
            deleteCategory(categoryToDelete);
        }
    });

    // Add Item
    itemForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ensure default form submission is prevented first

        const name = itemNameInput.value.trim();
        const quantity = parseInt(itemQuantityInput.value);
        const price = parseFloat(itemPriceInput.value);
        let category = itemCategorySelect.value;
        const newCategory = itemCategoryNewInput.value.trim();

        if (newCategory) {
            addCategory(newCategory);
            category = newCategory;
        }

        if (!name || isNaN(quantity) || isNaN(price) || !category) {
            alert(translations[currentLanguage].alertFillDetails); // Use translated alert message
            return;
        }

        const newItem = {
            id: Date.now(),
            name,
            quantity,
            price,
            category
        };

        items.push(newItem);
        saveItems();
        renderItems();
        itemForm.reset();
        itemCategoryNewInput.value = ''; // Clear new category input
        renderCategoryDropdowns(); // Re-render to ensure new category is selected if added
    });

    // Edit and Delete Item delegation
    inventoryTableBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const idToDelete = parseInt(e.target.dataset.id);
            items = items.filter(item => item.id !== idToDelete);
            saveItems();
            renderItems();
        }

        if (e.target.classList.contains('edit-btn')) {
            const idToEdit = parseInt(e.target.dataset.id);
            const itemToEdit = items.find(item => item.id === idToEdit);

            if (itemToEdit) {
                editItemIdInput.value = itemToEdit.id;
                editItemNameInput.value = itemToEdit.name;
                editItemQuantityInput.value = itemToEdit.quantity;
                editItemPriceInput.value = itemToEdit.price;
                editItemCategorySelect.value = itemToEdit.category;
                editItemCategoryNewInput.value = ''; // Clear new category input for edit modal
                renderCategoryDropdowns(); // Ensure categories are up-to-date in edit modal
                editItemCategorySelect.value = itemToEdit.category; // Re-select after rendering

                editModal.classList.add('show');
            }
        }
    });

    // Close Edit Modal
    closeModalButton.addEventListener('click', () => {
        editModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.classList.remove('show');
        }
    });

    // Save Edited Item
    editItemForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = parseInt(editItemIdInput.value);
        const name = editItemNameInput.value.trim();
        const quantity = parseInt(editItemQuantityInput.value);
        const price = parseFloat(editItemPriceInput.value);
        let category = editItemCategorySelect.value;
        const newCategory = editItemCategoryNewInput.value.trim();

        if (newCategory) {
            addCategory(newCategory);
            category = newCategory;
        }

        if (!name || isNaN(quantity) || isNaN(price) || !category) {
            alert(translations[currentLanguage].alertFillDetails);
            return;
        }

        items = items.map(item =>
            item.id === id
                ? { ...item, name, quantity, price, category }
                : item
        );

        saveItems();
        renderItems();
        editModal.classList.remove('show');
        renderCategoryDropdowns(); // Re-render to ensure new category is selected if added
    });

    // Search Functionality
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const filteredItems = items.filter(item =>
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
        renderItems(filteredItems);
    });
});
