/* import { getAllProjects } from '../models/projects.js';


// Define any controller functions
const showProjectsPage = async (req, res) => {
    const projects = await getAllProjects();
    const title = 'Service Projects';

    res.render('projects', { title, projects });
};  

// Export any controller functions
export { showProjectsPage }; */

/* import { getUpcomingProjects, getProjectDetails } from '../models/projects.js';

// 1. Constante para limitar a 5 proyectos
const NUMBER_OF_UPCOMING_PROJECTS = 5;

// 2. Controlador actualizado para mostrar solo los próximos 5 proyectos
const showProjectsPage = async (req, res, next) => {
    try {
        const projects = await getUpcomingProjects(NUMBER_OF_UPCOMING_PROJECTS);
        const title = 'Upcoming Service Projects'; // Título actualizado según la rúbrica

        res.render('projects', { title, projects });
    } catch (error) {
        next(error); // Pasa el error al manejador global
    }
};  

// 3. Nuevo controlador para los detalles de un proyecto individual
const showProjectDetailsPage = async (req, res, next) => {
    try {
        const projectId = req.params.id; // Extrae el ID de la URL (/project/:id)
        const project = await getProjectDetails(projectId);
        
        // Si el proyecto no existe en la base de datos, lanzamos un 404
        if (!project) {
            const error = new Error('Service Project Not Found');
            error.status = 404;
            throw error;
        }
        
        res.render('project', {
            title: project.title,
            project: project
        });
    } catch (error) {
        next(error);
    }
};

// 4. Exportamos ambas funciones
export { showProjectsPage, showProjectDetailsPage }; */




import { body, validationResult } from 'express-validator'; // 👈 Importamos express-validator
import { 
        getUpcomingProjects,
        getProjectDetails,
        createProject,
        updateProject    
} from '../models/projects.js';
import { getCategoriesByProject } from '../models/categories.js';
import { getAllOrganizations } from '../models/organizations.js';

const NUMBER_OF_UPCOMING_PROJECTS = 5;

// 🌟 REQUERIMIENTO: Creamos el array de reglas de validación en el servidor
const projectValidation = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 3, max: 200 }).withMessage('Title must be between 3 and 200 characters'),
    body('description')
        .trim()
        .notEmpty().withMessage('Description is required')
        .isLength({ max: 1000 }).withMessage('Description must be less than 1000 characters'),
    body('location')
        .trim()
        .notEmpty().withMessage('Location is required')
        .isLength({ max: 200 }).withMessage('Location must be less than 200 characters'),
    body('date')
        .notEmpty().withMessage('Date is required')
        .isISO8601().withMessage('Date must be a valid date format'),
    body('organizationId')
        .notEmpty().withMessage('Organization is required')
        .isInt().withMessage('Organization must be a valid integer')
];

// Mostrar página principal de proyectos próximos
const showProjectsPage = async (req, res, next) => {
    try {
        const projects = await getUpcomingProjects(NUMBER_OF_UPCOMING_PROJECTS);
        const title = 'Upcoming Service Projects'; 
        res.render('projects', { title, projects });
    } catch (error) {
        next(error); 
    }
};  

// Mostrar detalles de un proyecto
const showProjectDetailsPage = async (req, res, next) => {
    try {
        const projectId = req.params.id; 
        const project = await getProjectDetails(projectId);
        
        if (!project) {
            const error = new Error('Service Project Not Found');
            error.status = 404;
            throw error;
        }
        
        const categories = await getCategoriesByProject(projectId);
        
        res.render('project', {
            title: project.title,
            project: project,
            categories: categories,
            messages: {
                success: req.flash('success'),
                error: req.flash('error')
            }
        });
    } catch (error) {
        next(error);
    }
};

// Mostrar formulario de nuevo proyecto
const showNewProjectForm = async (req, res) => {
    try {
        const organizations = await getAllOrganizations();
        const title = 'Add New Service Project';
        
        // 🌟 CORRECCIÓN: Capturamos req.flash('error') y req.flash('success') 
        // exactamente igual que lo haces en showProjectDetailsPage
        res.render('new-project', { 
            title, 
            organizations,
            messages: {
                success: req.flash('success'),
                error: req.flash('error')
            }
        });
    } catch (error) {
        console.error('Error loading new project form:', error);
        res.redirect('/projects');
    }
};

// Procesar el envío del formulario
const processNewProjectForm = async (req, res) => {
    // 🌟 REQUERIMIENTO: Comprobamos si express-validator detectó errores
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        errors.array().forEach((error) => {
            req.flash('error', error.msg);
        });
        return res.redirect('/new-project');
    }

    // Extraer datos de req.body
    const { title, description, location, date, organizationId } = req.body;

    try {
        // Crear el nuevo proyecto en la base de datos
        const newProjectId = await createProject(title, description, location, date, organizationId);

        req.flash('success', 'New service project created successfully!');
        res.redirect(`/project/${newProjectId}`);
    } catch (error) {
        console.error('Error creating new project:', error);
        req.flash('error', 'There was an error creating the service project.');
        res.redirect('/new-project');
    }
};

//mostrar el formulario de edicion del proyecto
const showEditProjectForm = async (req, res) => {
    try {
        const projectId = req.params.id;
        const project = await getProjectDetails(projectId);
        const organizations = await getAllOrganizations();

        res.render('edit-project', { 
            title: 'Edit Project', // 👈 ¡Añade esta línea aquí!
            project, 
            organizations 
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading edit project form');
    }
};
//procesar la actualizacion del proyecto
const processEditProjectForm = async (req, res) => {
    try {
        const projectId = req.params.id;
        const { title, description, location, project_date, organization_id } = req.body;

        await updateProject(projectId, title, description, location, project_date, organization_id);

        // Redirige a la página de detalles del proyecto actualizado
        res.redirect(`/project/${projectId}`);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating project');
    }
};


export { 
    showProjectsPage,
    showProjectDetailsPage,
    showNewProjectForm,
    processNewProjectForm,
    projectValidation,
    showEditProjectForm,
    processEditProjectForm
};