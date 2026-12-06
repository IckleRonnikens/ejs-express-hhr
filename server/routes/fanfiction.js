const express = require('express');
const router = express.Router();

const writersRoutes = require('./writers');
const archivesRoutes = require('./archives');

module.exports = (param) => {
    const { fanfictionService } = param;

    router.get('/', async (req, res, next) => {
        const fanfictionlist = await fanfictionService.getList();

        return res.render('fanfiction/index', {
            page: 'Fanfiction',
            fanfictionlist
        });
    });

    router.use('/writers', writersRoutes(param));
    router.use('/archives', archivesRoutes(param));

    return router;
};