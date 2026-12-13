
const express = require('express'); 

const aboutRoutes = require('./about');
const blogRoutes = require('./blog');

const fanartRoutes = require('./fanart');
const artistsRoutes = require('./artists'); 
const galleryRoutes = require('./gallery');

const fanfictionRoutes = require('./fanfiction');
const writersRoutes = require('./writers'); 
const archivesRoutes = require('./archives'); 

const faqRoutes = require('./faq');
const feedbackRoutes = require('./feedback');

const quotesRoutes = require('./quotes');
const searchRoutes = require('./search');
const searchApiRoute = require('./api/search');


const router = express.Router();

module.exports = (param) => {

    const { writersService } = param; 
    const { artistsService } = param; 


    router.get('/', async(req, res, next) => {

        const writerslist = await writersService.getListShort();
        const artistslist = await artistsService.getListShort();
        return res.render('index', {page: 'Home', writerslist, artistslist});
        
    });

    router.use('/about', aboutRoutes(param));
    router.use('/blog', blogRoutes(param));

    router.use('/fanart', fanartRoutes(param));
    router.use('/artists', artistsRoutes(param));
    router.use('/gallery', galleryRoutes(param));

    router.use('/fanfiction', fanfictionRoutes(param));
    router.use('/writers', writersRoutes(param));
    router.use('/archives', archivesRoutes(param));

    router.use('/faq', faqRoutes(param));
    router.use('/feedback', feedbackRoutes(param));

    router.use('/quotes', quotesRoutes(param));
    router.use('/search', searchRoutes(param));
    router.use('/api/search', searchApiRoute(param));

    return router;
};

