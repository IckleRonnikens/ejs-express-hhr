const express = require('express');
const router = express.Router();

module.exports = (param) => {
    const { archivesService } = param;

    router.get('/', async (req, res, next) => {
        const archiveslist = await archivesService.getList();

        return res.render('fanfiction/archives/index', {
            page: 'Archives',
            archiveslist
        });
    });



    return router; 
};

