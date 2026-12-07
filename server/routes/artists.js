const express = require('express');
const router = express.Router();

module.exports = (param) => {
    const { artistsService } = param;

    router.get('/', async (req, res, next) => {
        const artistslist = await artistsService.getList();

        return res.render('fanart/artists/index', {
            page: 'Artists',
            artistslist
        });
    });

 
    router.get('/:name', async(req, res, next) => {

        try {
            const promises = []; 
            promises.push(artistsService.getArtists(req.params.name)); 
            promises.push(artistsService.getArtworksForArtists(req.params.name)); 
            const result = await Promise.all(promises) 

            if(!result[0]){
                return next();
            }

            return res.render('fanart/artists/artistsDetails', {
                page: req.params.name, 
                artists: result[0],
                artworks: result[1],
            });
        }catch (err){
            return next(err);
        }
        
    });

    return router; 
};

