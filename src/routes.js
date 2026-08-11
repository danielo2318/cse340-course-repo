/* import express from 'express';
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
         processLogout,
         showDashboard, 
         requireLogin,
         requireRole,
         showUsersPage
       } from './controllers/users.js'; 
import { handleAddVolunteer,
         handleRemoveVolunteer 
       } from './controllers/volunteers.js';
const router = express.Router();



// 1. RUTAS PÚBLICAS Y DE CONSULTA

router.get('/', showHomePage);

// Organizaciones
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);

// Proyectos
router.get('/projects', showProjectsPage);
router.get('/project/:id', showProjectDetailsPage);

// Categorías
router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);

// Ruta para pruebas de errores
router.get('/test-error', testErrorPage);




// 2. AUTENTICACIÓN Y USUARIOS

router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);

// Dashboard (requiere estar logueado)
router.get('/dashboard', requireLogin, showDashboard);




// 3. RUTAS DE ADMINISTRACIÓN (SOLO ADMIN)

// --- ORGANIZACIONES ---
router.get('/new-organization', requireRole('admin'), showNewOrganizationForm);
router.post('/new-organization', requireRole('admin'), organizationValidation, processNewOrganizationForm);

router.get('/edit-organization/:id', requireRole('admin'), showEditOrganizationForm);
router.post('/edit-organization/:id', requireRole('admin'), organizationValidation, processEditOrganizationForm);

// --- PROYECTOS ---
router.get('/new-project', requireRole('admin'), showNewProjectForm);
router.post('/new-project', requireRole('admin'), projectValidation, processNewProjectForm);

router.get('/edit-project/:id', requireRole('admin'), showEditProjectForm);
router.post('/edit-project/:id', requireRole('admin'), processEditProjectForm);

router.get('/assign-categories/:projectId', requireRole('admin'), showAssignCategoriesForm);
router.post('/assign-categories/:projectId', requireRole('admin'), processAssignCategoriesForm);

// --- CATEGORÍAS ---
router.get('/new-category', requireRole('admin'), showNewCategoryForm);
router.post('/new-category', requireRole('admin'), processNewCategoryForm);

router.get('/edit-category/:id', requireRole('admin'), showEditCategoryForm);
router.post('/edit-category/:id', requireRole('admin'), processEditCategoryForm);

//Ruta para listar usuarios (Solo Administradores)
router.get('/users', requireLogin, requireRole('admin'), showUsersPage);

router.post('/projects/:id/volunteer', requireLogin, handleAddVolunteer);
router.post('/projects/:id/unvolunteer', requireLogin, handleRemoveVolunteer);


export default router; */

import express from 'express';
import { showHomePage } from './controllers/index.js';
import { 
    showOrganizationsPage,
    showOrganizationDetailsPage,
    showNewOrganizationForm,
    processNewOrganizationForm,
    organizationValidation,
    showEditOrganizationForm,
    processEditOrganizationForm
} from './controllers/organizations.js';
import { testErrorPage } from './controllers/errors.js';
import { 
    showProjectsPage,
    showProjectDetailsPage,
    showNewProjectForm,
    processNewProjectForm,
    projectValidation,
    showEditProjectForm,
    processEditProjectForm
} from './controllers/projects.js';
import { 
    showCategoriesPage,
    showCategoryDetailsPage,
    showAssignCategoriesForm, 
    processAssignCategoriesForm,
    showNewCategoryForm,
    processNewCategoryForm,
    showEditCategoryForm,
    processEditCategoryForm 
} from './controllers/categories.js';
import { 
    showUserRegistrationForm, 
    processUserRegistrationForm,
    showLoginForm,
    processLoginForm,
    processLogout,
    showDashboard, 
    requireLogin,
    requireRole,
    showUsersPage
} from './controllers/users.js'; 
import { 
    handleAddVolunteer,
    handleRemoveVolunteer 
} from './controllers/volunteers.js';

const router = express.Router();


// ========================================
// 1. RUTAS PÚBLICAS Y DE CONSULTA
// ========================================

router.get('/', showHomePage);

// Organizaciones
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);

// Proyectos (Soporta /projects, /projects/:id y /project/:id para tus vistas EJS)
router.get('/projects', showProjectsPage);
router.get('/projects/:id', showProjectDetailsPage);
router.get('/project/:id', showProjectDetailsPage);

// Categorías
router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);

// Prueba de errores
router.get('/test-error', testErrorPage);


// ========================================
// 2. AUTENTICACIÓN Y USUARIOS
// ========================================

router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);

// Dashboard (Requiere estar autenticado)
router.get('/dashboard', requireLogin, showDashboard);


// ========================================
// 3. RUTAS DE VOLUNTARIADO (SOLO USUARIOS REGISTRADOS)
// ========================================

// Soporta peticiones POST tanto en /project/ como en /projects/
router.post('/project/:id/volunteer', requireLogin, handleAddVolunteer);
router.post('/project/:id/unvolunteer', requireLogin, handleRemoveVolunteer);

router.post('/projects/:id/volunteer', requireLogin, handleAddVolunteer);
router.post('/projects/:id/unvolunteer', requireLogin, handleRemoveVolunteer);


// ========================================
// 4. RUTAS DE ADMINISTRACIÓN (SOLO ADMINS LOGUEADOS)
// ========================================

// --- ORGANIZACIONES ---
router.get('/new-organization', requireLogin, requireRole('admin'), showNewOrganizationForm);
router.post('/new-organization', requireLogin, requireRole('admin'), organizationValidation, processNewOrganizationForm);

router.get('/edit-organization/:id', requireLogin, requireRole('admin'), showEditOrganizationForm);
router.post('/edit-organization/:id', requireLogin, requireRole('admin'), organizationValidation, processEditOrganizationForm);

// --- PROYECTOS ---
router.get('/new-project', requireLogin, requireRole('admin'), showNewProjectForm);
router.post('/new-project', requireLogin, requireRole('admin'), projectValidation, processNewProjectForm);

router.get('/edit-project/:id', requireLogin, requireRole('admin'), showEditProjectForm);
router.post('/edit-project/:id', requireLogin, requireRole('admin'), processEditProjectForm);

router.get('/assign-categories/:projectId', requireLogin, requireRole('admin'), showAssignCategoriesForm);
router.post('/assign-categories/:projectId', requireLogin, requireRole('admin'), processAssignCategoriesForm);

// --- CATEGORÍAS ---
router.get('/new-category', requireLogin, requireRole('admin'), showNewCategoryForm);
router.post('/new-category', requireLogin, requireRole('admin'), processNewCategoryForm);

router.get('/edit-category/:id', requireLogin, requireRole('admin'), showEditCategoryForm);
router.post('/edit-category/:id', requireLogin, requireRole('admin'), processEditCategoryForm);

// --- GESTIÓN DE USUARIOS ---
router.get('/users', requireLogin, requireRole('admin'), showUsersPage);


export default router;