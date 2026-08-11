import { addVolunteer, removeVolunteer } from '../models/volunteers.js';

/**
 * Inscribir al usuario actual en un proyecto
 */
const handleAddVolunteer = async (req, res, next) => {
    try {
        const projectId = req.params.id;
        const userId = req.session.user.user_id;

        await addVolunteer(projectId, userId);
        req.flash('success', 'You have successfully signed up to volunteer for this project!');
        
        // Redirige de vuelta a la misma página del proyecto
        res.redirect(req.get('Referrer') || `/project/${projectId}`);
    } catch (error) {
        next(error);
    }
};

/**
 * Retirar al usuario actual de un proyecto
 */
const handleRemoveVolunteer = async (req, res, next) => {
    try {
        const projectId = req.params.id;
        const userId = req.session.user.user_id;

        await removeVolunteer(projectId, userId);
        req.flash('info', 'You have removed yourself as a volunteer from this project.');
        
        // Redirige de vuelta a la misma página
        res.redirect(req.get('Referrer') || `/project/${projectId}`);
    } catch (error) {
        next(error);
    }
};

export {
    handleAddVolunteer,
    handleRemoveVolunteer
};