/* import express from 'express';
import { showOrganizationDetailsPage } from './controllers/organizations.js';
import { showHomePage } from './controllers/index.js';
import { showOrganizationsPage } from './controllers/organizations.js';
import { showProjectsPage } from './controllers/projects.js';
import { showCategoriesPage } from './controllers/categories.js';
import { testErrorPage } from './controllers/errors.js';

import { showProjectsPage, showProjectDetailsPage } from './controllers/projects.js'; */


import express from 'express';
import { showHomePage } from './controllers/index.js';
import { showOrganizationsPage,
         showOrganizationDetailsPage,
         showNewOrganizationForm,
         processNewOrganizationForm,
         organizationValidation,
         showEditOrganizationForm,
         processEditOrganizationForm
          } from './controllers/organizations.js';
import { testErrorPage } from './controllers/errors.js';
import { showNewProjectForm,
         processNewProjectForm,
         projectValidation,
         showEditProjectForm,
         processEditProjectForm
       } from './controllers/projects.js';
// 💡 Combinados limpiamente en una sola línea y removido el duplicado
import { showProjectsPage, showProjectDetailsPage } from './controllers/projects.js';
//last import
import { showCategoriesPage,
         showCategoryDetailsPage,
         showAssignCategoriesForm, 
         processAssignCategoriesForm,
         showNewCategoryForm,
         processNewCategoryForm,
         showEditCategoryForm,
         processEditCategoryForm 
        } from './controllers/categories.js';
import { showUserRegistrationForm, 
         processUserRegistrationForm,
         showLoginForm,
         processLoginForm,
         processLogout
       } from './controllers/users.js'; 
const router = express.Router();

router.get('/', showHomePage);
router.get('/organizations', showOrganizationsPage);
router.get('/projects', showProjectsPage);
router.get('/categories', showCategoriesPage);

// error-handling routes
router.get('/test-error', testErrorPage);

// Route for organization details page
router.get('/organization/:id', showOrganizationDetailsPage);
router.get('/project/:id', showProjectDetailsPage);
// Route for new organization page
router.get('/new-organization', showNewOrganizationForm);
//last route 
router.get('/category/:id', showCategoryDetailsPage);
// Route to display the edit organization form
router.get('/edit-organization/:id', showEditOrganizationForm);
// Route for new project page
router.get('/new-project', showNewProjectForm);

// Route to handle new organization form submission
router.post('/new-organization', organizationValidation, processNewOrganizationForm);
// Route to handle the edit organization form submission
router.post('/edit-organization/:id', organizationValidation, processEditOrganizationForm);
// Route to handle new project form submission
router.post('/new-project', projectValidation, processNewProjectForm);
// Routes to handle the assign categories to project form
router.get('/assign-categories/:projectId', showAssignCategoriesForm);
router.post('/assign-categories/:projectId', processAssignCategoriesForm);
// Ruta GET para mostrar el formulario de edición
router.get('/edit-project/:id', showEditProjectForm);
// Ruta POST para recibir los datos del formulario y actualizar
router.post('/edit-project/:id', processEditProjectForm);




// Rutas para Crear Categoría
router.get('/new-category', showNewCategoryForm);
router.post('/new-category', processNewCategoryForm);

// Rutas para Editar Categoría
router.get('/edit-category/:id', showEditCategoryForm);
router.post('/edit-category/:id', processEditCategoryForm);

// User registration routes
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);
// User login routes
router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);

export default router;