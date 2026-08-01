/* import { getAllCategories } from '../models/categories.js';

// Define any controller functions
const showCategoriesPage = async (req, res) => {
    const categories = await getAllCategories();
    const title = 'Service Categories';

    res.render('categories', { title, categories });
};  

// Export any controller functions
export { showCategoriesPage }; */

import { 
    getAllCategories, 
    getCategoryById, 
    getProjectsByCategory, 
    getCategoriesByProject, 
    updateCategoryAssignments,
    insertCategory,
    updateCategory 
} from '../models/categories.js';

import { getProjectDetails } from '../models/projects.js'; // 🌟 Importación del modelo de proyectos

// Controlador de la página general de categorías
const showCategoriesPage = async (req, res, next) => {
    try {
        const categories = await getAllCategories();
        const title = 'Service Categories';
        res.render('categories', { title, categories });
    } catch (error) {
        next(error);
    }
};  

// Controlador para los detalles de una categoría individual
const showCategoryDetailsPage = async (req, res, next) => {
    try {
        const categoryId = req.params.id;
        const category = await getCategoryById(categoryId);
        const projects = await getProjectsByCategory(categoryId);

        if (!category) {
            const error = new Error('Category Not Found');
            error.status = 404;
            throw error;
        }

        res.render('category-details', {
            title: `Category: ${category.name}`,
            category: category,
            projects: projects
        });
    } catch (error) {
        next(error);
    }
};

// Muestra el formulario de asignación de categorías (Corregido y con try/catch)
const showAssignCategoriesForm = async (req, res, next) => {
    try {
        const projectId = req.params.projectId;

        const projectDetails = await getProjectDetails(projectId);
        const categories = await getAllCategories();
        // Modificado para usar la función correcta de tu modelo
        const assignedCategories = await getCategoriesByProject(projectId); 

        const title = 'Assign Categories to Project';

        res.render('assign-categories', { title, projectId, projectDetails, categories, assignedCategories });
    } catch (error) {
        next(error);
    }
};

// Procesa el envío del formulario (Corregido y con try/catch)
const processAssignCategoriesForm = async (req, res, next) => {
    try {
        const projectId = req.params.projectId;
        const selectedCategoryIds = req.body.categoryIds || [];
        
        // Asegurar que selectedCategoryIds sea un array
        const categoryIdsArray = Array.isArray(selectedCategoryIds) ? selectedCategoryIds : [selectedCategoryIds];
        
        await updateCategoryAssignments(projectId, categoryIdsArray);
        
        req.flash('success', 'Categories updated successfully.');
        res.redirect(`/project/${projectId}`);
    } catch (error) {
        next(error);
    }
};


//Muestra el formulario para crear una nueva categoría
const showNewCategoryForm = (req, res) => {
    res.render('new-category', { 
        title: 'Create New Category',
        error: null, 
        categoryName: '' 
    });
};

//Procesa el formulario de nueva categoría con validación del servidor
const processNewCategoryForm = async (req, res, next) => {
    try {
        const { category_name } = req.body;
        
        // Server-side validation: Max 100, Min 3, Not empty
        if (!category_name || category_name.length > 100 || category_name.length < 3) {
            return res.render('new-category', { 
                title: 'Create New Category',
                error: 'Category name must be between 3 and 100 characters.',
                categoryName: category_name || ''
            });
        }

        await insertCategory(category_name);
        
        req.flash('success', 'Category created successfully.');
        // Redirige a la página principal de categorías (ajusta la ruta si es distinta)
        res.redirect('/categories'); 
    } catch (error) {
        next(error);
    }
};

// Muestra el formulario para editar una categoría
const showEditCategoryForm = async (req, res, next) => {
    try {
        const categoryId = req.params.id;
        const category = await getCategoryById(categoryId);
        
        if (!category) {
            const error = new Error('Category Not Found');
            error.status = 404;
            throw error;
        }

        res.render('edit-category', { 
            title: 'Edit Category',
            error: null, 
            category 
        });
    } catch (error) {
        next(error);
    }
};

// Procesa el formulario de edición con validación del servidor
const processEditCategoryForm = async (req, res, next) => {
    try {
        const categoryId = req.params.id;
        const { category_name } = req.body;

        // Server-side validation
        if (!category_name || category_name.length > 100 || category_name.length < 3) {
            // Reconstruimos el objeto category para que la vista no falle al intentar leer category.name
            const category = { category_id: categoryId, name: category_name || '' };
            return res.render('edit-category', { 
                title: 'Edit Category',
                error: 'Category name must be between 3 and 100 characters.',
                category
            });
        }

        await updateCategory(categoryId, category_name);
        
        req.flash('success', 'Category updated successfully.');
        res.redirect('/categories'); 
    } catch (error) {
        next(error);
    }
};

// Exportaciones
export { 
    showCategoriesPage,
    showCategoryDetailsPage,
    processAssignCategoriesForm,
    showAssignCategoriesForm,
    showNewCategoryForm,
    processNewCategoryForm,
    showEditCategoryForm,
    processEditCategoryForm
};