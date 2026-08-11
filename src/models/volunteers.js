import db from './db.js';

/**
 * Registrar un usuario como voluntario en un proyecto
 */
const addVolunteer = async (projectId, userId) => {
    const query = `
        INSERT INTO project_volunteer (project_id, user_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING;
    `;
    await db.query(query, [projectId, userId]);
};

/**
 * Eliminar el registro de un voluntario de un proyecto
 */
const removeVolunteer = async (projectId, userId) => {
    const query = `
        DELETE FROM project_volunteer
        WHERE project_id = $1 AND user_id = $2;
    `;
    await db.query(query, [projectId, userId]);
};

/**
 * Verificar si un usuario específico ya es voluntario de un proyecto
 */
const isUserVolunteered = async (projectId, userId) => {
    const query = `
        SELECT 1 FROM project_volunteer
        WHERE project_id = $1 AND user_id = $2;
    `;
    const result = await db.query(query, [projectId, userId]);
    return result.rows.length > 0;
};

/**
 * Obtener todos los proyectos en los que un usuario está inscrito como voluntario
 */
const getVolunteeredProjectsByUser = async (userId) => {
    const query = `
        SELECT p.project_id, p.title, p.description, p.location, p.project_date, o.name AS organization_name
        FROM service_project p
        JOIN project_volunteer pv ON p.project_id = pv.project_id
        JOIN organization o ON p.organization_id = o.organization_id
        WHERE pv.user_id = $1
        ORDER BY p.project_date ASC;
    `;
    const result = await db.query(query, [userId]);
    return result.rows;
};

export {
    addVolunteer,
    removeVolunteer,
    isUserVolunteered,
    getVolunteeredProjectsByUser
};