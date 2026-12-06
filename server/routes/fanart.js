const express = require('express');
const router = express.Router();

const artistsRoutes = require('./artists');
const galleryRoutes = require('./gallery');

module.exports = (param) => {
    const { fanartService } = param;

    router.get('/', async (req, res, next) => {
        const fanartlist = await fanartService.getList();

        return res.render('fanart/index', {
            page: 'Fanart',
            fanartlist
        });
    });

    router.use('/artists', artistsRoutes(param));
    router.use('/gallery', galleryRoutes(param));

    return router;
};