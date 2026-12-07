const express = require('express');
const router = express.Router();

module.exports = (param) => {
    const { writersService } = param;

    router.get('/', async (req, res, next) => {
        const writerslist = await writersService.getList();

        return res.render('fanfiction/writers/index', {
            page: 'Writers',
            writerslist
        });
    });

 
    router.get('/:name', async(req, res, next) => {

        try {
            const promises = []; 
            promises.push(writersService.getWriters(req.params.name)); 
            promises.push(writersService.getStoriesForWriters(req.params.name)); 
            const result = await Promise.all(promises) 

            if(!result[0]){
                return next();
            }

            return res.render('fanfiction/writers/writersDetails', {
                page: req.params.name, 
                writers: result[0],
                stories: result[1],
            });
        }catch (err){
            return next(err);
        }
        
    });

    return router; 
};

